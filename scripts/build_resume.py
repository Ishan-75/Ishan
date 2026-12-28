from pathlib import Path


PAGE_WIDTH = 612
PAGE_HEIGHT = 792
CONTENT = []


def text(x, y, size, value, font="F1", color=(0.12, 0.12, 0.12)):
    safe = value.replace("\\", "\\\\").replace("(", "\\(").replace(")", "\\)")
    red, green, blue = color
    CONTENT.append(
        f"BT /{font} {size} Tf {red:.3f} {green:.3f} {blue:.3f} rg "
        f"1 0 0 1 {x} {y} Tm ({safe}) Tj ET"
    )


def line(y, color=(0.82, 0.80, 0.77)):
    red, green, blue = color
    CONTENT.append(f"q {red:.3f} {green:.3f} {blue:.3f} RG .7 w 48 {y} m 564 {y} l S Q")


def heading(y, label):
    text(48, y, 10, label.upper(), "F2", (0.95, 0.24, 0.19))
    line(y - 8)


text(48, 737, 34, "Ishan", "F2", (0.05, 0.05, 0.05))
text(48, 716, 11, "FULL-STACK DEVELOPER  |  MECHATRONICS ENGINEERING STUDENT", "F2", (0.30, 0.29, 0.27))
text(48, 692, 9, "Puducherry, India  |  ishanrajavelu.official.75@gmail.com", "F1")
text(48, 677, 9, "github.com/Ishan-75", "F1", (0.35, 0.33, 0.31))
line(660, (0.95, 0.24, 0.19))

heading(635, "Profile")
text(48, 615, 9, "B.Tech Mechatronics Engineering student interested in full-stack development and practical software.")
text(48, 601, 9, "Builds across frontend interfaces, backend APIs, and database systems.")

heading(570, "Education")
text(48, 550, 11, "B.Tech Mechatronics Engineering", "F2")
text(48, 534, 9, "Puducherry Technological University  |  Expected graduation: 2029")

heading(503, "Selected projects")
text(48, 483, 10, "ShiftHorizon Attendance Management System", "F2")
text(48, 468, 8.5, "React, FastAPI, SQLAlchemy  |  Offline attendance queue, synchronization, authentication, and reporting.")
text(48, 450, 10, "FarmApp", "F2")
text(48, 435, 8.5, "React, Vite, Python backend  |  Farm-to-market project with price breakdown and persistent cart modules.")
text(48, 417, 10, "Salary Tracker / WorkTrack", "F2")
text(48, 402, 8.5, "React and Tailwind CSS UI concept with login screens and a repository design mockup.")
text(48, 389, 8.5, "Node.js, Express.js, and PostgreSQL are the planned backend stack.", "F1", (0.35, 0.33, 0.31))

heading(356, "Additional projects")
text(48, 336, 9, "Bank Management System - Python, SQLite")
text(48, 320, 9, "File Organiser - Python, OS, Shutil")
text(48, 304, 9, "Mood Player - JavaScript")

heading(270, "Technical skills")
text(48, 250, 9, "Programming: Python, JavaScript, HTML, CSS, C++")
text(48, 234, 9, "Frontend: React, Vite, Tailwind CSS")
text(48, 218, 9, "Backend: FastAPI, Node.js, Express.js")
text(48, 202, 9, "Data: SQLAlchemy, SQLite, MySQL, PostgreSQL")
text(48, 186, 9, "Tools: Git, GitHub, VS Code, Postman, Vercel")

line(69, (0.95, 0.24, 0.19))
text(48, 49, 8, "ISHAN.DEV  |  github.com/Ishan-75", "F2", (0.35, 0.33, 0.31))

stream = "\n".join(CONTENT).encode("ascii")
objects = [
    b"<< /Type /Catalog /Pages 2 0 R >>",
    b"<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    f"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 {PAGE_WIDTH} {PAGE_HEIGHT}] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>".encode("ascii"),
    b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>",
    f"<< /Length {len(stream)} >>\nstream\n".encode("ascii") + stream + b"\nendstream",
]

pdf = bytearray(b"%PDF-1.4\n%\xe2\xe3\xcf\xd3\n")
offsets = [0]
for number, obj in enumerate(objects, start=1):
    offsets.append(len(pdf))
    pdf.extend(f"{number} 0 obj\n".encode("ascii"))
    pdf.extend(obj)
    pdf.extend(b"\nendobj\n")

xref_offset = len(pdf)
pdf.extend(f"xref\n0 {len(offsets)}\n".encode("ascii"))
pdf.extend(b"0000000000 65535 f \n")
for offset in offsets[1:]:
    pdf.extend(f"{offset:010d} 00000 n \n".encode("ascii"))
pdf.extend(
    f"trailer\n<< /Size {len(offsets)} /Root 1 0 R >>\nstartxref\n{xref_offset}\n%%EOF\n".encode("ascii")
)

output = Path(__file__).resolve().parents[1] / "public" / "Ishan_Resume.pdf"
output.write_bytes(pdf)
print(f"Created {output}")
