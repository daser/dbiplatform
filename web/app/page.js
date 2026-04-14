'use client';

import { useMemo, useState } from 'react';

const quizSteps = [
  {
    key: 'profile',
    title: 'What best describes you?',
    options: ['Student', 'Young Professional', 'Entrepreneur', 'Civil Servant', 'Business Executive'],
  },
  {
    key: 'goal',
    title: 'What is your main goal right now?',
    options: ['Get a job', 'Increase income', 'Use AI at work', 'Build technical skills', 'Train my team'],
  },
  {
    key: 'interest',
    title: 'Which path interests you most?',
    options: ['AI & Productivity', 'Cybersecurity', 'Data & Analytics', 'Digital Trade', 'Executive Digital Leadership'],
  },
];

function recommendationFor(answers) {
  const interest = answers.interest || '';
  const goal = answers.goal || '';

  if (interest === 'Executive Digital Leadership' || goal === 'Train my team') {
    return {
      title: 'Executive Digital Leadership',
      summary: 'A premium pathway for public and private sector leaders driving digital transformation.',
    };
  }

  if (interest === 'Cybersecurity') {
    return {
      title: 'Cybersecurity',
      summary: 'A practical pathway into cyber awareness, defense fundamentals, and enterprise security readiness.',
    };
  }

  if (interest === 'Data & Analytics') {
    return {
      title: 'Data & Analytics',
      summary: 'Build job-ready skills in data analysis, dashboards, and decision support.',
    };
  }

  if (goal === 'Get a job' || goal === 'Increase income') {
    return {
      title: 'AI & Productivity',
      summary: 'Learn high-value AI workflows you can apply for work, freelancing, and career growth.',
    };
  }

  return {
    title: 'Digital Trade',
    summary: 'Develop practical skills for digital commerce, modern business operations, and online growth.',
  };
}

const cardStyle = {
  background: 'rgba(255,255,255,0.04)',
  border: '1px solid rgba(255,255,255,0.1)',
  borderRadius: 24,
  boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
};

const buttonStyle = {
  background: '#fff',
  color: '#000',
  border: 0,
  borderRadius: 16,
  padding: '14px 18px',
  cursor: 'pointer',
  fontWeight: 600,
};

const optionStyle = {
  width: '100%',
  textAlign: 'left',
  background: 'rgba(0,0,0,0.2)',
  color: '#fff',
  border: '1px solid rgba(255,255,255,0.1)',
  borderRadius: 18,
  padding: '16px',
  cursor: 'pointer',
};

export default function Home() {
  const [stage, setStage] = useState('home');
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [form, setForm] = useState({ name: '', email: '', phone: '' });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const currentStep = quizSteps[stepIndex];
  const result = useMemo(() => recommendationFor(answers), [answers]);

  const chooseAnswer = (value) => {
    const updated = { ...answers, [currentStep.key]: value };
    setAnswers(updated);

    if (stepIndex < quizSteps.length - 1) {
      setStepIndex(stepIndex + 1);
    } else {
      setStage('capture');
    }
  };

  const submitLead = async () => {
    setError('');
    if (!form.name || !form.email || !form.phone) {
      setError('Please complete your name, email, and phone number.');
      return;
    }

    setSubmitting(true);
    try {
      const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
      const res = await fetch(`${baseUrl}/leads`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          answers,
          recommendation: result.title,
          source: 'premium-web-funnel',
        }),
      });

      if (!res.ok) throw new Error('Submit failed');
      setStage('done');
    } catch (e) {
      setError('Something went wrong while submitting. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main style={{ minHeight: '100vh', background: 'linear-gradient(180deg, #020617 0%, #0f172a 100%)' }}>
      <section style={{ maxWidth: 1200, margin: '0 auto', padding: '28px 24px 80px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 40, gap: 16, flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ padding: '10px 14px', borderRadius: 16, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', fontWeight: 700 }}>DBI</div>
            <div style={{ color: '#cbd5e1' }}>Digital Bridge Institute</div>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <div style={{ padding: '8px 12px', borderRadius: 999, background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.25)', color: '#a7f3d0', fontSize: 12 }}>NCC Capacity Development Arm</div>
            <div style={{ padding: '8px 12px', borderRadius: 999, background: 'rgba(56,189,248,0.1)', border: '1px solid rgba(56,189,248,0.25)', color: '#bae6fd', fontSize: 12 }}>ITU-linked credibility</div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.15fr 0.85fr', gap: 28 }}>
          <div>
            <div style={{ display: 'inline-block', padding: '10px 14px', borderRadius: 999, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#cbd5e1', fontSize: 14 }}>
              Trusted digital skills pathways for work, leadership, and national capability
            </div>
            <h1 style={{ fontSize: 56, lineHeight: 1.05, margin: '22px 0 0', letterSpacing: '-0.03em' }}>
              Discover the right digital skills path for your next opportunity.
            </h1>
            <p style={{ fontSize: 20, lineHeight: 1.7, color: '#cbd5e1', maxWidth: 760, marginTop: 22 }}>
              Take a 60-second assessment and get a tailored recommendation across AI, Cybersecurity, Data, Digital Trade, or Executive Digital Leadership — powered by the Digital Bridge Institute.
            </p>

            <div style={{ display: 'flex', gap: 12, marginTop: 28, flexWrap: 'wrap' }}>
              <button style={buttonStyle} onClick={() => { setStage('quiz'); setStepIndex(0); }}>Start free assessment</button>
              <button style={{ ...buttonStyle, background: 'transparent', color: '#fff', border: '1px solid rgba(255,255,255,0.18)' }}>Explore programmes</button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, marginTop: 34 }}>
              {[
                ['Institutional credibility', 'NCC-backed training reputation'],
                ['Practical focus', 'Skills mapped to real workplace outcomes'],
                ['National reach', 'Programmes and campuses across Nigeria'],
              ].map(([title, text]) => (
                <div key={title} style={{ ...cardStyle, padding: 18 }}>
                  <div style={{ fontWeight: 700 }}>{title}</div>
                  <div style={{ color: '#cbd5e1', fontSize: 14, lineHeight: 1.7, marginTop: 6 }}>{text}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ ...cardStyle, padding: 28, alignSelf: 'start' }}>
            {stage === 'home' && (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'center' }}>
                  <div>
                    <div style={{ color: '#cbd5e1', fontSize: 14 }}>Skill Assessment</div>
                    <div style={{ fontSize: 30, fontWeight: 700, marginTop: 6 }}>Find your best-fit path</div>
                  </div>
                  <div style={{ padding: '10px 12px', borderRadius: 14, background: 'rgba(0,0,0,0.2)', color: '#cbd5e1', fontSize: 14 }}>~ 60 sec</div>
                </div>

                <div style={{ marginTop: 22, display: 'grid', gap: 12 }}>
                  {[
                    'Personalised recommendation',
                    'Clear next-step programme fit',
                    'Built for learners, professionals, and institutions',
                  ].map((item) => (
                    <div key={item} style={{ ...optionStyle, cursor: 'default' }}>{item}</div>
                  ))}
                </div>

                <button style={{ ...buttonStyle, width: '100%', marginTop: 20 }} onClick={() => { setStage('quiz'); setStepIndex(0); }}>
                  Begin assessment
                </button>
                <div style={{ textAlign: 'center', color: '#94a3b8', fontSize: 12, marginTop: 12 }}>No payment required. Get your recommendation first.</div>
              </div>
            )}

            {stage === 'quiz' && (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#cbd5e1', fontSize: 14 }}>
                  <div>Step {stepIndex + 1} of {quizSteps.length}</div>
                  <div>Assessment</div>
                </div>
                <div style={{ height: 8, background: 'rgba(255,255,255,0.08)', borderRadius: 999, marginTop: 12 }}>
                  <div style={{ width: `${((stepIndex + 1) / quizSteps.length) * 100}%`, height: 8, background: '#fff', borderRadius: 999 }} />
                </div>
                <h2 style={{ fontSize: 30, marginTop: 22 }}>{currentStep.title}</h2>
                <div style={{ display: 'grid', gap: 12, marginTop: 20 }}>
                  {currentStep.options.map((option) => (
                    <button key={option} style={optionStyle} onClick={() => chooseAnswer(option)}>{option}</button>
                  ))}
                </div>
              </div>
            )}

            {stage === 'capture' && (
              <div>
                <div style={{ color: '#cbd5e1', fontSize: 14 }}>Your best-fit recommendation</div>
                <div style={{ ...optionStyle, cursor: 'default', marginTop: 10, background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.25)' }}>
                  <div style={{ fontWeight: 700, fontSize: 18 }}>{result.title}</div>
                  <div style={{ color: '#d1fae5', fontSize: 14, lineHeight: 1.7, marginTop: 6 }}>{result.summary}</div>
                </div>

                <h3 style={{ fontSize: 24, marginTop: 22 }}>Get your result and next-step guidance</h3>
                <p style={{ color: '#cbd5e1', fontSize: 14, lineHeight: 1.7 }}>
                  Enter your details and DBI can send your recommended path and programme follow-up.
                </p>

                <div style={{ display: 'grid', gap: 12, marginTop: 18 }}>
                  <input
                    placeholder="Full name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    style={{ padding: '14px 16px', borderRadius: 16, border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(0,0,0,0.2)', color: '#fff' }}
                  />
                  <input
                    placeholder="Email address"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    style={{ padding: '14px 16px', borderRadius: 16, border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(0,0,0,0.2)', color: '#fff' }}
                  />
                  <input
                    placeholder="Phone / WhatsApp number"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    style={{ padding: '14px 16px', borderRadius: 16, border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(0,0,0,0.2)', color: '#fff' }}
                  />
                </div>

                {error ? <div style={{ color: '#fda4af', marginTop: 10, fontSize: 14 }}>{error}</div> : null}

                <button style={{ ...buttonStyle, width: '100%', marginTop: 18 }} onClick={submitLead} disabled={submitting}>
                  {submitting ? 'Submitting...' : 'Get my recommendation'}
                </button>

                <div style={{ color: '#94a3b8', fontSize: 12, marginTop: 10 }}>
                  Your information is used only for programme follow-up.
                </div>
              </div>
            )}

            {stage === 'done' && (
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 30, fontWeight: 700 }}>Your result has been saved</div>
                <p style={{ color: '#cbd5e1', maxWidth: 480, margin: '12px auto 0', lineHeight: 1.7 }}>
                  A DBI follow-up can now guide you toward the most relevant programme, cohort, or executive track.
                </p>
                <div style={{ ...optionStyle, cursor: 'default', marginTop: 20 }}>
                  <div style={{ color: '#94a3b8', fontSize: 13 }}>Recommended path</div>
                  <div style={{ fontSize: 18, fontWeight: 700, marginTop: 6 }}>{result.title}</div>
                </div>
                <button
                  style={{ ...buttonStyle, marginTop: 18 }}
                  onClick={() => {
                    setStage('home');
                    setStepIndex(0);
                    setAnswers({});
                    setForm({ name: '', email: '', phone: '' });
                  }}
                >
                  Start again
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
