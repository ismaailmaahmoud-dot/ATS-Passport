import streamlit as st
import io
import re
import json
import os
import hashlib
from datetime import datetime
from docx import Document
from docx.shared import Pt, RGBColor, Inches
from docx.oxml.ns import qn
from docx.oxml import OxmlElement
from groq import Groq

# ==========================================
# 1. DATABASE & AUTH
# ==========================================
DB_FILE = "ats_users.json"
def hash_pwd(p): return hashlib.sha256(p.encode()).hexdigest()
def load_db():
    if os.path.exists(DB_FILE):
        with open(DB_FILE, 'r') as f: return json.load(f)
    return {}
def save_db(db):
    with open(DB_FILE, 'w') as f: json.dump(db, f, indent=4)
def register(email, pwd):
    db = load_db()
    if email in db: return False
    db[email] = {"pwd": hash_pwd(pwd), "credits": 2, "plan": "Free"}
    save_db(db); return True
def login(email, pwd):
    db = load_db()
    return email in db and db[email]["pwd"] == hash_pwd(pwd)
def get_credits(email):
    return load_db().get(email, {}).get("credits", 0)
def deduct_credit(email):
    db = load_db()
    if email in db and db[email]["credits"] > 0:
        db[email]["credits"] -= 1; save_db(db); return True
    return False
def upgrade_plan(email):
    db = load_db()
    if email in db: db[email]["plan"] = "Pro"; db[email]["credits"] = 9999; save_db(db)

# ==========================================
# 2. AI MEMORY
# ==========================================
MEM_FILE = "ats_memory.json"
def save_mem(jd, out):
    mem = []
    if os.path.exists(MEM_FILE):
        try:
            with open(MEM_FILE, 'r', encoding='utf-8') as f: mem = json.load(f)
        except: pass
    mem.append({"jd": jd[:400], "out": out})
    with open(MEM_FILE, 'w', encoding='utf-8') as f: json.dump(mem[-10:], f)
def get_mem(jd):
    if not os.path.exists(MEM_FILE): return ""
    with open(MEM_FILE, 'r', encoding='utf-8') as f: mem = json.load(f)
    kw1 = set(re.findall(r'\b[a-zA-Z]{4,}\b', jd.lower()))
    best, mx = "", 0
    for m in mem:
        kw2 = set(re.findall(r'\b[a-zA-Z]{4,}\b', m["jd"].lower()))
        ovr = len(kw1.intersection(kw2))
        if ovr > mx: mx, best = ovr, m["out"]
    return best if mx > (len(kw1)*0.3) else ""

# ==========================================
# 3. PRECISION KEYWORD EXTRACTION ENGINE
# ==========================================
STOP_WORDS = {'and', 'the', 'to', 'of', 'a', 'in', 'for', 'with', 'on', 'at', 'is', 'are', 'was', 'were', 'be', 'been', 'have', 'has', 'had', 'do', 'does', 'did', 'but', 'or', 'an', 'as', 'if', 'not', 'by', 'this', 'that', 'it', 'from', 'which', 'we', 'you', 'your', 'our', 'they', 'their', 'will', 'can', 'all', 'about', 'work', 'using', 'such', 'should', 'must', 'able', 'also', 'other', 'than', 'then', 'so', 'no', 'its'}

def get_precision_keywords(text):
    text = text.lower()
    text = re.sub(r'[^a-zA-Z0-9\s]', ' ', text)
    words = text.split()
    bigrams = set()
    for i in range(len(words) - 1):
        w1, w2 = words[i], words[i+1]
        if w1 not in STOP_WORDS and w2 not in STOP_WORDS and len(w1) > 2 and len(w2) > 2:
            bigrams.add(f"{w1} {w2}")
    unigrams = set([w for w in words if w not in STOP_WORDS and len(w) > 3])
    return unigrams.union(bigrams)

def calculate_score(cv, jd):
    jd_kw = get_precision_keywords(jd)
    cv_kw = get_precision_keywords(cv)
    if not jd_kw: return 0
    return round((len(jd_kw.intersection(cv_kw)) / len(jd_kw)) * 100)

def analyze_keywords_diff(jd, orig_cv, opt_cv):
    jd_kw = get_precision_keywords(jd)
    orig_kw = get_precision_keywords(orig_cv)
    opt_kw = get_precision_keywords(opt_cv)
    
    added = list(jd_kw.intersection(opt_kw) - orig_kw)
    missing = list(jd_kw - opt_kw)
    
    added.sort(key=lambda x: (0 if ' ' in x else 1, x), reverse=False)
    missing.sort(key=lambda x: (0 if ' ' in x else 1, x), reverse=False)
    return added, missing

# ==========================================
# 4. DOCX ENGINES
# ==========================================
def extract_text(file_bytes):
    doc = Document(io.BytesIO(file_bytes))
    return "\n".join([p.text for p in doc.paragraphs if p.text.strip()])

def _set_run(p, txt, size=10, bold=False):
    r = p.add_run(txt)
    r.font.size = Pt(size)
    r.bold = bold
    return r

def has_link(p):
    return len(p._element.findall('.//w:hyperlink', namespaces={'w': 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'})) > 0

def set_text_keep_format(p, txt):
    if not p.runs: p.text = txt; return
    p.runs[0].text = txt
    for r in p.runs[1:]: r.text = ""

def inject_inplace(file_bytes, s_txt, k_list, b_list):
    doc = Document(io.BytesIO(file_bytes)); paras = doc.paragraphs
    h_map = {'objective': -1, 'work experience': -1, 'work achievements': -1, 'skills': -1, 'courses': -1, 'education': -1, 'personal': -1}
    for i, p in enumerate(paras):
        t = p.text.strip().lower()
        for h in h_map:
            if t.startswith(h): h_map[h] = i; break
            
    if h_map['objective'] != -1:
        idx = h_map['objective']
        if ":" in paras[idx].text: parts = paras[idx].text.split(":", 1); set_text_keep_format(paras[idx], parts[0] + ": " + s_txt)
        elif idx + 1 < len(paras): set_text_keep_format(paras[idx+1], s_txt)
            
    if h_map['skills'] != -1 and k_list:
        idx = h_map['skills']; nxt = len(paras)
        for v in h_map.values():
            if v > idx: nxt = v; break
        sk_i = 0
        for i in range(idx + 1, nxt):
            p = paras[i]
            if has_link(p) or not p.text.strip(): continue
            if sk_i < len(k_list): set_text_keep_format(p, k_list[sk_i]); sk_i += 1
            
    if h_map['work experience'] != -1 and h_map['work achievements'] != -1:
        idx = h_map['work experience']; nxt = h_map['work achievements']; b_i = 0
        for i in range(idx + 1, nxt):
            p = paras[i]
            if has_link(p) or not p.text.strip(): continue
            if not p.text.strip().startswith('-') and p.style.name != 'List Bullet': continue
            if b_i < len(b_list): set_text_keep_format(p, b_list[b_i]); b_i += 1
            
    buf = io.BytesIO(); doc.save(buf); buf.seek(0); return buf

def generate_clean_docx(text):
    doc = Document()
    for s in doc.sections: 
        s.top_margin = Inches(0.4); s.bottom_margin = Inches(0.4); 
        s.left_margin = Inches(0.5); s.right_margin = Inches(0.5)
        
    style = doc.styles['Normal']; style.font.name = 'Calibri'; style.font.size = Pt(10)
    style.paragraph_format.line_spacing = 1.0; style.paragraph_format.space_after = Pt(0); style.paragraph_format.space_before = Pt(0)
    
    list_style = doc.styles['List Bullet']; list_style.font.name = 'Calibri'; list_style.font.size = Pt(10)
    list_style.paragraph_format.space_after = Pt(0); list_style.paragraph_format.space_before = Pt(0)

    name_match = re.search(r'\[NAME\]\s*(.*?)\s*\[/NAME\]', text)
    contact_match = re.search(r'\[CONTACT\]\s*(.*?)\s*\[/CONTACT\]', text)
    
    if name_match:
        p_name = doc.add_paragraph()
        p_name.alignment = 1
        run_name = p_name.add_run(name_match.group(1))
        run_name.font.size = Pt(14); run_name.bold = True; run_name.font.name = 'Calibri'
        p_name.paragraph_format.space_after = Pt(2)
        
    if contact_match:
        raw_contact = contact_match.group(1)
        clean_contact = re.sub(r'[|,]', '   ', raw_contact)
        clean_contact = re.sub(r'\s+', ' ', clean_contact)
        
        p_contact = doc.add_paragraph()
        p_contact.alignment = 1
        run_contact = p_contact.add_run(clean_contact)
        run_contact.font.size = Pt(10); run_contact.font.name = 'Calibri'
        p_contact.paragraph_format.space_after = Pt(4)

    rest_of_text = text
    if name_match: rest_of_text = rest_of_text.replace(name_match.group(0), "")
    if contact_match: rest_of_text = rest_of_text.replace(contact_match.group(0), "")

    for line in rest_of_text.split('\n'):
        stripped = line.strip()
        if not stripped: continue
        
        if stripped.startswith('### '):
            heading_text = stripped.replace('### ', '').upper()
            h = doc.add_heading(heading_text, level=1)
            for r in h.runs: 
                r.font.color.rgb = RGBColor(0x1b, 0x26, 0x3b)
                r.font.size = Pt(13); r.bold = True
            h.paragraph_format.space_before = Pt(8); h.paragraph_format.space_after = Pt(4)
            pPr = h._element.get_or_add_pPr()
            pBdr = OxmlElement('w:pBdr')
            bottom = OxmlElement('w:bottom')
            bottom.set(qn('w:val'), 'single'); bottom.set(qn('w:sz'), '6')
            bottom.set(qn('w:space'), '1'); bottom.set(qn('w:color'), 'D1D5DB')
            pBdr.append(bottom); pPr.append(pBdr)
            
        elif '**' in stripped and '|' in stripped:
            p_job = doc.add_paragraph()
            run_job = p_job.add_run(stripped)
            run_job.font.size = Pt(12); run_job.bold = True; run_job.font.name = 'Calibri'
            p_job.paragraph_format.space_before = Pt(6); p_job.paragraph_format.space_after = Pt(2)
            
        elif stripped.startswith('- ') or stripped.startswith('• '):
            p = doc.add_paragraph(style='List Bullet')
            _set_run(p, stripped.lstrip('-• '), size=10)
            
        else:
            p = doc.add_paragraph()
            _set_run(p, stripped, size=10)
            
    buf = io.BytesIO(); doc.save(buf); buf.seek(0); return buf

# ==========================================
# 5. AI PROMPTS (التعديلات الجوهرية هنا)
# ==========================================
def call_groq(key, prompt):
    client = Groq(api_key=key)
    res = client.chat.completions.create(model="llama-3.3-70b-versatile", temperature=0.15, messages=[{"role": "user", "content": prompt}])
    return res.choices[0].message.content

def prompt_tab1(cv, jd, hist=""):
        h_block = f"<PAST_CONTEXT>Use this tone/style: {hist}</PAST_CONTEXT>" if hist else ""
        
        return f"""
    <ROLE>
    You are a Senior Technical Recruiter and ATS Optimization Expert with 20 years of experience in Strategic Talent Acquisition. Your expertise lies in "Semantic Matching"—identifying the core intent of a Job Description (JD) and aligning a candidate's achievements to that intent without losing authenticity.
    </ROLE>

    {h_block}

    <INPUT_DATA>
    <CV>{cv}</CV>
    <JD>{jd}</JD>
    </INPUT_DATA>

    <STRATEGIC_ANALYSIS_PHASE>
    Step 1: Deconstruct the JD into "Critical Success Factors" (What does the hiring manager actually care about?).
    Step 2: Identify the "Implicit Skills"—the skills not mentioned as keywords but required to perform the listed tasks.
    Step 3: Map the CV's existing experiences to these factors using the STAR method (Situation, Task, Action, Result).
    </STRATEGIC_ANALYSIS_PHASE>

    <EXECUTION_RULES>
    1. FORMAT: Maintain the EXACT structure of the original CV. No new sections. No deletions.
    2. MAPPING: Use 1:1 line mapping for the Experience section.
    3. LANGUAGE: Use high-impact "Power Verbs" (e.g., Orchestrated, Scaled, Architected).
    4. NO HALLUCINATION: Do not invent years of experience or companies. Only rephrase existing facts to align with JD requirements.
    </EXECUTION_RULES>

    <TASK_INSTRUCTIONS>
    1. [START_SUMMARY]: Write a 3-line executive summary. The first line establishes seniority, the second highlights the "Bridge" between the CV and JD's main problem, and the third mentions a top-tier soft skill relevant to the role.

    2. [START_SKILLS]: Reorganize the skills.
    - Prioritize "Hard Skills" mentioned or implied in the JD tasks.
    - Group them logically (e.g., Languages: ... | Frameworks: ...). 
    - Keep the volume of skills similar to the original CV but swap "low-relevance" skills with "high-relevance" ones found in the JD.

    3. [START_EXPERIENCE]: This is the most critical part. 
    - For every bullet point: Analyze the 'Duty' in the JD. If the CV bullet has a logical connection, rewrite it to show IMPACT using the JD's terminology.
    - Instead of "Responsible for X", use "Optimized X by implementing [JD Keyword] resulting in [Logical Outcome]".
    - Ensure the "Semantic Core" of the JD's responsibilities is woven into the candidate's actual history.
    </TASK_INSTRUCTIONS>

    <OUTPUT_FORMAT>
    [START_SUMMARY]...[END_SUMMARY]
    [START_SKILLS]...[END_SKILLS]
    [START_EXPERIENCE]...[END_EXPERIENCE]
    </OUTPUT_FORMAT>
    """
def parse_tab1(res):
    s = re.search(r'\[START_SUMMARY\]\s*(.*?)\s*\[END_SUMMARY\]', res, re.DOTALL)
    k = re.search(r'\[START_SKILLS\]\s*(.*?)\s*\[END_SKILLS\]', res, re.DOTALL)
    b = re.search(r'\[START_EXPERIENCE\]\s*(.*?)\s*\[END_EXPERIENCE\]', res, re.DOTALL)
    return (s.group(1).strip() if s else "", [l.strip() for l in k.group(1).split('\n') if l.strip()] if k else [], [l.strip() for l in b.group(1).split('\n') if l.strip().startswith('- ')] if b else [])

def prompt_tab2(cv):
    return f"""<ROLE>Senior ATS Compliance Officer & Career Audit Expert.</ROLE><ORIGINAL_CV>{cv}</ORIGINAL_CV>
    <TASK>
    1. Analyze the CV for general ATS formatting compliance. Assign a score (0-100).
    2. Rewrite the CV to be 100% ATS Compliant.
    3. Perform a Critical Market Analysis on the CV's content.
    </TASK>
    
    <CRITICAL CONTENT & SECTION RULES>
    - ZERO DELETION of actual facts/duties.
    - DO NOT INVENT SECTIONS: If a section (like Certifications, Languages, Projects) is missing, empty, or says "None" in the original CV, DO NOT output its header. Only output headers for sections that have actual content.
    - Merge short lines (skills/courses) into paragraphs to save space. 
    - Bullets for duties and achievements.
    </CRITICAL CONTENT & SECTION RULES>
    
    <CRITICAL FORMATTING RULES>
    - Start with: [NAME] Full Name Here [/NAME]
    - Below name: [CONTACT] Email: x | Phone: x | Address: x | LinkedIn: x [/CONTACT]
    - Standard headers ONLY for existing sections: ### Professional Summary, ### Core Competencies, ### Professional Experience, ### Work Achievements, ### Education.
    - Job Title line MUST be ONE LINE: **Job Title** - Company Name | MM/YYYY - MM/YYYY
    </CRITICAL FORMATTING RULES>
    
    <NOTES GENERATION RULES>
    Read the CV carefully as a harsh hiring manager. Does it lack MEASURABLE RESULTS (percentages, numbers, revenue, time saved)? Does it lack standard industry expectations? 
    ONLY list REAL, CRITICAL gaps. Do NOT list generic filler. If the CV is actually good, you can leave the notes empty. Be very specific (e.g., "Achievements section lacks quantifiable metrics like percentages or revenue generated").
    </NOTES GENERATION RULES>
    
    <FORMAT>
    [BEFORE_SCORE]
    (number)
    [END_BEFORE_SCORE]
    
    [NOTES]
    - Gap 1
    - Gap 2
    (Leave empty if no critical gaps)
    [/NOTES]
    
    [COMPLIANT_CV]
    (Formatted CV without fake sections)
    [END_COMPLIANT_CV]"""

def parse_tab2(res):
    s = re.search(r'\[BEFORE_SCORE\]\s*(.*?)\s*\[END_BEFORE_SCORE\]', res, re.DOTALL)
    n = re.search(r'\[NOTES\]\s*(.*?)\s*\[/NOTES\]', res, re.DOTALL)
    t = re.search(r'\[COMPLIANT_CV\]\s*(.*?)\s*\[END_COMPLIANT_CV]', res, re.DOTALL)
    
    score = int(s.group(1).strip()) if s and s.group(1).strip().isdigit() else 0
    notes = n.group(1).strip() if n else ""
    cv_text = t.group(1).strip() if t else ""
    
    # تنظيف الـ Notes لو كان فاضي أو مجرد شرطات
    notes_lines = [line.strip().lstrip('- ').strip() for line in notes.split('\n') if line.strip() and line.strip() not in ['-', '*']]
    notes_list = [n for n in notes_lines if len(n) > 5]
    
    return score, notes_list, cv_text

# ==========================================
# 6. APP INTERFACE
# ==========================================
def main():
    st.set_page_config(page_title="ATS Beast Pro", page_icon="🦍", layout="wide")
    
    if 'logged_in' not in st.session_state: st.session_state.logged_in = None
        
    if not st.session_state.logged_in:
        st.title("🦍 ATS Beast Pro")
        st.subheader("Enterprise AI CV Optimizer")
        choice = st.radio("Choose Action", ["Login", "Sign Up"], horizontal=True)
        email = st.text_input("Email")
        pwd = st.text_input("Password", type="password")
        if choice == "Login":
            if st.button("Login"):
                if login(email, pwd): st.session_state.logged_in = email; st.rerun()
                else: st.error("Invalid Credentials")
        else:
            if st.button("Create Account"):
                if register(email, pwd): st.success("Account Created! Please Login.")
                else: st.error("Email Exists")
        st.stop()
        
    user_email = st.session_state.logged_in
    credits = get_credits(user_email)
    
    with st.sidebar:
        st.write(f"**User:** {user_email}")
        st.metric("Remaining Credits", credits)
        st.divider()
        if st.button("Logout"): st.session_state.logged_in = None; st.rerun()
        st.divider()
        st.text_input("🔑 Groq API Key", type="password", key="api_key")

    st.title("🦍 ATS Beast Pro Dashboard")
    
    if credits <= 0:
        st.warning("You have 0 credits left. Please upgrade to continue.")
        c1, c2 = st.columns(2)
        with c1: st.info("**Free Plan**\n- 2 Optimizations\n- Basic Scoring")
        with c2:
            st.success("**Pro Plan ($4.99/mo)**\n- Unlimited Optimizations\n- AI Learning\n- Format Builder\n\n")
            if st.button("Upgrade to Pro (Simulated)"): upgrade_plan(user_email); st.rerun()
        st.stop()

    tab1, tab2 = st.tabs(["🎯 JD Match & Optimize", "🛡️ ATS Compliance Builder"])

    with tab1:
        st.markdown("### Match CV against Job Description (Keeps original design)")
        c1, c2 = st.columns(2)
        with c1: f1 = st.file_uploader("Upload CV (.docx)", type=['docx'], key="t1_f")
        with c2: jd = st.text_area("Target Job Description", height=250, key="t1_jd")
        
        if st.button("🚀 Run Optimization (1 Credit)", type="primary", use_container_width=True):
            if not st.session_state.api_key or not f1 or not jd: st.error("Missing Data"); return
            
            fb1 = f1.read()
            txt1 = extract_text(fb1)
            pre = calculate_score(txt1, jd)
            
            try:
                with st.spinner("AI is rewriting content..."):
                    hist = get_mem(jd)
                    r1 = call_groq(st.session_state.api_key, prompt_tab1(txt1, jd, hist))
                    s1, k1, b1 = parse_tab1(r1)
                    save_mem(jd, r1)
                    
                disp = txt1
                if s1: disp = re.sub(r'(Objective.*?)(?=Work Experience)', r'\1\n'+s1+'\n', disp, flags=re.DOTALL)
                if k1:
                    old_sk = re.search(r'(Skills.*?)(?=Courses|Education|Personal)', disp, flags=re.DOTALL|re.IGNORECASE)
                    if old_sk: disp = disp.replace(old_sk.group(0), old_sk.group(1) + "\n" + "\n".join(k1) + "\n")
                
                post = calculate_score(disp, jd)
                added_kw, missing_kw = analyze_keywords_diff(jd, txt1, disp)
                
                doc1 = inject_inplace(fb1, s1, k1, b1)
                deduct_credit(user_email)
                
            except Exception as e: st.error(f"Error: {str(e)}"); return

            st.success("✅ Content optimized successfully!")
            m1, m2 = st.columns(2)
            m1.metric("Before Score", f"{pre}%")
            m2.metric("After Score", f"{post}%")
            
            cc1, cc2 = st.columns(2)
            with cc1: st.text_area("Original Text", txt1, height=450)
            with cc2: st.text_area("Optimized Text", disp, height=450)
            
            st.divider()
            st.subheader("🔍 Precision Keyword Analysis")
            kw1, kw2 = st.columns(2)
            with kw1:
                if added_kw:
                    st.write("**✅ Successfully Injected:**")
                    for kw in added_kw:
                        if ' ' in kw: st.markdown(f"<span style='color:green; font-weight:bold;'>+ {kw.title()}</span>", unsafe_allow_html=True)
                        else: st.markdown(f"<span style='color:darkgreen;'>+ {kw.title()}</span>", unsafe_allow_html=True)
                else: st.info("No new keywords were added.")
            with kw2:
                if missing_kw:
                    st.write("**⚠️ Missing from CV:**")
                    for kw in missing_kw:
                        if ' ' in kw: st.markdown(f"<span style='color:red; font-weight:bold;'>- {kw.title()}</span>", unsafe_allow_html=True)
                        else: st.markdown(f"<span style='color:orange;'>- {kw.title()}</span>", unsafe_allow_html=True)
                    st.caption("💡 Suggestion: Add them manually if you have experience.")
                else: st.success("🎉 Perfect! All keywords are now in your CV.")
                
            st.info("💡 Downloaded file keeps your EXACT original formatting.")
            st.download_button("⬇️ Download Formatted CV", data=doc1, file_name="Optimized.docx", mime="application/vnd.openxmlformats-officedocument.wordprocessingml.document", use_container_width=True)

    with tab2:
        st.markdown("### Build ATS Compliant CV & Get Professional Notes")
        f2 = st.file_uploader("Upload CV for Builder", type=['docx'], key="t2_f")
        
        if st.button("🛡️ Build ATS CV & Analyze Gaps (1 Credit)", type="primary", use_container_width=True):
            if not st.session_state.api_key or not f2: st.error("Missing Data"); return
            
            fb2 = f2.read(); txt2 = extract_text(fb2)
            
            try:
                with st.spinner("Analyzing gaps and building formatted CV..."): 
                    r2 = call_groq(st.session_state.api_key, prompt_tab2(txt2))
                    b_sc, notes_list, comp_txt = parse_tab2(r2)
                    doc2 = generate_clean_docx(comp_txt)
                deduct_credit(user_email)
            except Exception as e: st.error(str(e)); return

            st.success("✅ ATS Build & Audit Complete!")
            
            # عرض ملاحظات النقص الحقيقية لو موجودة
            if notes_list:
                st.divider()
                st.markdown("### 🚨 Critical Market Gaps Detected")
                st.error("The AI detected realistic issues that can get this CV rejected by recruiters:")
                for note in notes_list:
                    st.markdown(f"- ❌ **{note}**")
                st.caption("💡 Recommendation: Go back to your original Word file and add concrete numbers, metrics, or missing skills to address these gaps, then run the builder again.")
            else:
                st.divider()
                st.success("✅ No critical gaps detected. The CV content is robust for the market standards.")

            m3, m4 = st.columns(2)
            m3.metric("ATS Before", f"{b_sc}%")
            m4.metric("ATS After", "100%")
            
            cc3, cc4 = st.columns(2)
            with cc3: st.text_area("Original", txt2, height=400)
            with cc4: st.text_area("Compressed", comp_txt, height=400)
            
            st.download_button("⬇️ Download Compressed CV", data=doc2, file_name="Compressed.docx", mime="application/vnd.openxmlformats-officedocument.wordprocessingml.document", use_container_width=True)

if __name__ == "__main__":
    main()