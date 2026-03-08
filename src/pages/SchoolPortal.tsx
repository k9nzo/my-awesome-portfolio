import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, GraduationCap, BookOpen, MessageSquare, AlertTriangle, TrendingUp, User, Calendar, ChevronRight, Award, Clock, Bell } from "lucide-react";
import { useState } from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] as const } }),
};

const student = {
  name: "Kevin Mugisha",
  grade: "Senior 3",
  school: "Green Hills Academy",
  avatar: "KM",
  gpa: "3.7",
  attendance: "96%",
  rank: "5th / 42",
};

const subjects = [
  { name: "Mathematics", mark: 87, grade: "A", trend: "up" },
  { name: "Physics", mark: 78, grade: "B+", trend: "up" },
  { name: "English", mark: 92, grade: "A+", trend: "stable" },
  { name: "Chemistry", mark: 72, grade: "B", trend: "down" },
  { name: "History", mark: 85, grade: "A", trend: "up" },
  { name: "Computer Science", mark: 95, grade: "A+", trend: "up" },
];

const disciplineRecords = [
  { date: "Mar 3, 2026", type: "Warning", reason: "Late to morning assembly", severity: "low" },
  { date: "Feb 18, 2026", type: "Merit", reason: "Outstanding science project presentation", severity: "positive" },
  { date: "Jan 25, 2026", type: "Warning", reason: "Incomplete homework submission", severity: "low" },
];

const messages = [
  { from: "Mrs. Uwimana (Math)", date: "Mar 7", subject: "Excellent progress in calculus", preview: "Kevin has shown remarkable improvement in calculus this term...", unread: true },
  { from: "Principal's Office", date: "Mar 5", subject: "Upcoming parent-teacher conference", preview: "We invite you to attend the parent-teacher conference on March 15th...", unread: true },
  { from: "Mr. Habimana (Sports)", date: "Mar 1", subject: "Basketball team selection", preview: "Kevin has been selected for the inter-school basketball team...", unread: false },
];

const features = [
  { icon: BookOpen, title: "Live Grades", desc: "See your child's marks updated in real-time as teachers grade." },
  { icon: AlertTriangle, title: "Discipline Tracker", desc: "Stay informed about conduct, merits, and any warnings." },
  { icon: MessageSquare, title: "School Messages", desc: "Direct communication channel with teachers and admin." },
  { icon: Calendar, title: "Event Calendar", desc: "Never miss exams, meetings, or school events." },
];

const SchoolPortal = () => {
  const [activeTab, setActiveTab] = useState<"marks" | "discipline" | "messages">("marks");

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ repeat: Infinity, duration: 12, ease: "easeInOut" }} className="fixed top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-primary/[0.06] blur-[120px] pointer-events-none" />
      <motion.div animate={{ scale: [1, 1.15, 1] }} transition={{ repeat: Infinity, duration: 15, ease: "easeInOut" }} className="fixed bottom-[10%] left-[-10%] w-[400px] h-[400px] rounded-full bg-accent/[0.05] blur-[100px] pointer-events-none" />

      {/* Nav */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-xl bg-background/80 border-b border-border/50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back
          </Link>
          <h1 className="font-display font-bold text-lg flex items-center gap-2"><GraduationCap className="w-5 h-5 text-primary" /> EduConnect</h1>
          <Bell className="w-5 h-5 text-muted-foreground" />
        </div>
      </nav>

      <main className="pt-24 pb-20">
        {/* Hero */}
        <section className="px-6 md:px-16 lg:px-24 py-16 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="text-primary font-display text-sm font-medium tracking-widest uppercase mb-3 block">Parent Portal</span>
            <h2 className="font-display text-4xl md:text-6xl font-bold mb-6">
              Stay Connected to<br /><span className="text-gradient">Your Child's</span> Education
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto text-lg mb-12">
              Access real-time academic performance, discipline records, and direct messages from school — all in one secure portal.
            </p>
          </motion.div>

          {/* Student Card */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="max-w-3xl mx-auto mb-12">
            <div className="bg-card border border-border rounded-3xl p-6 md:p-8">
              <div className="flex flex-col md:flex-row items-center gap-6">
                <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <span className="text-2xl font-display font-bold text-primary">{student.avatar}</span>
                </div>
                <div className="text-center md:text-left flex-1">
                  <h3 className="font-display text-xl font-bold">{student.name}</h3>
                  <p className="text-muted-foreground">{student.grade} • {student.school}</p>
                </div>
                <div className="flex gap-6">
                  {[
                    { label: "GPA", value: student.gpa },
                    { label: "Attendance", value: student.attendance },
                    { label: "Class Rank", value: student.rank },
                  ].map(stat => (
                    <div key={stat.label} className="text-center">
                      <p className="text-primary font-bold text-xl">{stat.value}</p>
                      <p className="text-xs text-muted-foreground">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Tabs */}
          <div className="max-w-3xl mx-auto mb-8">
            <div className="flex gap-2 bg-card border border-border rounded-2xl p-1.5">
              {(["marks", "discipline", "messages"] as const).map(tab => (
                <button key={tab} onClick={() => setActiveTab(tab)} className={`flex-1 py-2.5 rounded-xl text-sm font-medium transition-all capitalize ${activeTab === tab ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20" : "text-muted-foreground hover:text-foreground"}`}>
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="max-w-3xl mx-auto">
            {activeTab === "marks" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
                {subjects.map((s, i) => (
                  <motion.div key={s.name} custom={i} initial="hidden" animate="visible" variants={fadeUp} className="bg-card border border-border rounded-xl p-4 flex items-center justify-between hover:border-primary/30 transition-all">
                    <div className="flex items-center gap-4">
                      <div className="bg-primary/10 w-10 h-10 rounded-xl flex items-center justify-center"><BookOpen className="w-5 h-5 text-primary" /></div>
                      <div className="text-left">
                        <p className="font-semibold text-sm">{s.name}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <TrendingUp className={`w-3 h-3 ${s.trend === "up" ? "text-emerald-500" : s.trend === "down" ? "text-red-500 rotate-180" : "text-muted-foreground"}`} />
                          <span className="text-xs text-muted-foreground">{s.trend === "up" ? "Improving" : s.trend === "down" ? "Needs attention" : "Stable"}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="font-bold text-lg">{s.mark}%</p>
                        <p className="text-xs text-muted-foreground">Grade: {s.grade}</p>
                      </div>
                      <div className="w-16 h-2 bg-secondary rounded-full overflow-hidden">
                        <motion.div initial={{ width: 0 }} animate={{ width: `${s.mark}%` }} transition={{ delay: 0.3 + i * 0.1, duration: 0.8 }} className="h-full bg-primary rounded-full" />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}

            {activeTab === "discipline" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
                {disciplineRecords.map((r, i) => (
                  <motion.div key={i} custom={i} initial="hidden" animate="visible" variants={fadeUp} className="bg-card border border-border rounded-xl p-4 flex items-center justify-between hover:border-primary/30 transition-all">
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${r.severity === "positive" ? "bg-emerald-500/10" : "bg-amber-500/10"}`}>
                        {r.severity === "positive" ? <Award className="w-5 h-5 text-emerald-500" /> : <AlertTriangle className="w-5 h-5 text-amber-500" />}
                      </div>
                      <div className="text-left">
                        <p className="font-semibold text-sm">{r.reason}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className={`text-xs px-2 py-0.5 rounded-full ${r.severity === "positive" ? "bg-emerald-500/10 text-emerald-500" : "bg-amber-500/10 text-amber-500"}`}>{r.type}</span>
                          <span className="text-xs text-muted-foreground flex items-center gap-1"><Clock className="w-3 h-3" />{r.date}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}

            {activeTab === "messages" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
                {messages.map((m, i) => (
                  <motion.div key={i} custom={i} initial="hidden" animate="visible" variants={fadeUp} className={`bg-card border rounded-xl p-4 flex items-center justify-between cursor-pointer hover:border-primary/30 transition-all ${m.unread ? "border-primary/20" : "border-border"}`}>
                    <div className="flex items-center gap-4 flex-1">
                      <div className="bg-primary/10 w-10 h-10 rounded-xl flex items-center justify-center relative">
                        <MessageSquare className="w-5 h-5 text-primary" />
                        {m.unread && <span className="absolute -top-1 -right-1 w-3 h-3 bg-primary rounded-full border-2 border-card" />}
                      </div>
                      <div className="text-left flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <p className="font-semibold text-sm">{m.subject}</p>
                          <span className="text-xs text-muted-foreground">{m.date}</span>
                        </div>
                        <p className="text-xs text-muted-foreground">{m.from}</p>
                        <p className="text-xs text-muted-foreground truncate mt-1">{m.preview}</p>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-muted-foreground ml-3 flex-shrink-0" />
                  </motion.div>
                ))}
              </motion.div>
            )}
          </div>
        </section>

        {/* Features */}
        <section className="px-6 md:px-16 lg:px-24 py-20">
          <div className="max-w-5xl mx-auto">
            <motion.h3 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="font-display text-2xl md:text-4xl font-bold text-center mb-14">
              Everything Parents <span className="text-gradient">Need</span>
            </motion.h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((f, i) => (
                <motion.div key={f.title} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="bg-card border border-border rounded-2xl p-6 text-center hover:border-primary/30 transition-all">
                  <div className="bg-primary/10 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4"><f.icon className="w-6 h-6 text-primary" /></div>
                  <h4 className="font-display font-semibold mb-2">{f.title}</h4>
                  <p className="text-muted-foreground text-sm">{f.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default SchoolPortal;
