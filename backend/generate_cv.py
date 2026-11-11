import os
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle

def generate_pdf(output_path):
    doc = SimpleDocTemplate(
        output_path,
        pagesize=letter,
        rightMargin=40, leftMargin=40, topMargin=40, bottomMargin=40
    )
    story = []
    styles = getSampleStyleSheet()

    title_style = ParagraphStyle(
        'CVTitle', parent=styles['Normal'],
        fontName='Helvetica-Bold', fontSize=22, leading=26,
        textColor=colors.HexColor('#11100F')
    )
    subtitle_style = ParagraphStyle(
        'CVSubtitle', parent=styles['Normal'],
        fontName='Helvetica-Bold', fontSize=11, leading=14,
        textColor=colors.HexColor('#E63946')
    )
    contact_style = ParagraphStyle(
        'CVContact', parent=styles['Normal'],
        fontName='Helvetica', fontSize=9, leading=12,
        textColor=colors.HexColor('#555555')
    )
    heading_style = ParagraphStyle(
        'CVHeading', parent=styles['Normal'],
        fontName='Helvetica-Bold', fontSize=13, leading=16,
        textColor=colors.HexColor('#E63946'), spaceBefore=12, spaceAfter=4
    )
    body_style = ParagraphStyle(
        'CVBody', parent=styles['Normal'],
        fontName='Helvetica', fontSize=9.5, leading=13,
        textColor=colors.HexColor('#222222'), spaceAfter=3
    )
    bullet_style = ParagraphStyle(
        'CVBullet', parent=styles['Normal'],
        fontName='Helvetica', fontSize=9, leading=12,
        textColor=colors.HexColor('#333333'), leftIndent=15, spaceAfter=2
    )

    story.append(Paragraph("JEEVAN A E", title_style))
    story.append(Spacer(1, 2))
    story.append(Paragraph("AI/ML Engineer & Full-Stack Developer", subtitle_style))
    story.append(Spacer(1, 4))
    contact_text = "Email: jeevanshetty444@gmail.com | Phone: +91 90353 41734 | GitHub: github.com/Jeevan-33 | LinkedIn: linkedin.com/in/jeevan-ae-360176334 | Bengaluru, India"
    story.append(Paragraph(contact_text, contact_style))
    story.append(HRFlowable(width="100%", thickness=1.5, color=colors.HexColor('#E63946'), spaceBefore=8, spaceAfter=8))

    story.append(Paragraph("EDUCATION", heading_style))
    story.append(Paragraph("<b>B.E. in Artificial Intelligence & Machine Learning</b> | Dayananda Sagar College of Engineering (DSCE), Bengaluru", body_style))
    story.append(Paragraph("<i>Visvesvaraya Technological University (VTU) • CGPA: 9.30/10.0 • Expected Graduation: 2028</i>", body_style))
    story.append(Paragraph("<b>Pre-University Education (Class XII)</b> | Alva's PU College, Moodbidri (Score: 95.5%)", body_style))
    story.append(Spacer(1, 4))

    story.append(Paragraph("TECHNICAL EXPERTISE", heading_style))
    skills_text = "<b>AI & Computer Vision:</b> PyTorch, OpenCV, nuScenes SDK, U-Net Segmentation, Ollama RAG, scikit-learn<br/>" \
                  "<b>Full-Stack Web:</b> FastAPI, React 19, PostgreSQL, Supabase, Docker, Docker Compose, Tailwind CSS<br/>" \
                  "<b>Autonomous Systems:</b> MATLAB, Simulink, NMPC Trajectory Control, Vehicle Kinematics<br/>" \
                  "<b>Tools & Automation:</b> Git, GitHub Actions, UiPath Studio RPA, TypeScript, Python"
    story.append(Paragraph(skills_text, body_style))
    story.append(Spacer(1, 4))

    story.append(Paragraph("FEATURED PROJECTS & SYSTEMS", heading_style))
    projects = [
        ("JobMatcher.io — AI Resume & Job Matching Platform", "FastAPI, React, PostgreSQL, Docker, scikit-learn",
         "Deployed production platform parsing PDF resumes and matching against 90+ live job postings using TF-IDF + cosine similarity (35%) and skill overlap (65%). Includes skill-gap learning plans with exportable PDFs."),
        ("DSCE Department Project Tracker", "React, FastAPI, Supabase, PostgreSQL, AI Chatbot",
         "Active departmental platform at DSCE AIML managing academic project lifecycles, reviews, marks, bulk Excel team imports, and GitHub README analysis."),
        ("Smart India Hackathon 2026 — Autonomous Vehicle Stack", "MATLAB, Simulink, NMPC Control, Kinematics",
         "Vehicle dynamics and trajectory tracking control stack (PS-37). Built locked-parameter bicycle kinematics model and NMPC trajectory tracking."),
        ("BEV 2D Occupancy Mapping — CV Pipeline", "PyTorch, OpenCV, nuScenes SDK, U-Net, Streamlit",
         "Camera-to-bird's-eye-view perception pipeline featuring low-light enhancement, U-Net segmentation, and homographic BEV warping generating 64x64 occupancy grids."),
        ("Local RAG Study Assistant", "Python, Ollama, Vector Index, Flask",
         "100% offline study assistant indexing personal PDFs and notes into a local vector store for context-cited Q&A via Ollama local LLMs without external API keys.")
    ]

    for title, tech, desc in projects:
        story.append(Paragraph(f"<b>{title}</b> <font color='#64748B'>[{tech}]</font>", body_style))
        story.append(Paragraph(f"• {desc}", bullet_style))
        story.append(Spacer(1, 2))

    doc.build(story)
    print(f"CV successfully generated at {output_path}")

if __name__ == "__main__":
    os.makedirs("frontend", exist_ok=True)
    generate_pdf("frontend/Jeevan_AE_CV.pdf")
