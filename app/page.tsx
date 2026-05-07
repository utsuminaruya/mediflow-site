"use client";

import { useEffect, useRef, useState } from "react";

// ロゴSVGコンポーネント
function LogoMark({ style }: { style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 200 140" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style={style}>
      <defs>
        <linearGradient id="lgL" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7DEAFF" />
          <stop offset="50%" stopColor="#1AB8D4" />
          <stop offset="100%" stopColor="#0A1B3D" />
        </linearGradient>
        <linearGradient id="lgR" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9DF0DC" />
          <stop offset="50%" stopColor="#5CE0C8" />
          <stop offset="100%" stopColor="#1AB8D4" />
        </linearGradient>
      </defs>
      <path d="M22 28 C 50 30, 78 60, 100 110 C 92 90, 70 70, 52 62 C 60 78, 70 92, 82 104 C 60 96, 40 78, 28 56 C 24 46, 22 36, 22 28 Z" fill="url(#lgL)" />
      <path d="M178 28 C 150 30, 122 60, 100 110 C 108 90, 130 70, 148 62 C 140 78, 130 92, 118 104 C 140 96, 160 78, 172 56 C 176 46, 178 36, 178 28 Z" fill="url(#lgR)" />
    </svg>
  );
}

// カウンターアニメーション
function Counter({ target }: { target: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const dur = 1800;
          const start = performance.now();
          const tick = (now: number) => {
            const t = Math.min(1, (now - start) / dur);
            const eased = 1 - Math.pow(1 - t, 3);
            setCount(Math.floor(target * eased));
            if (t < 1) requestAnimationFrame(tick);
            else setCount(target);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref}>{count.toLocaleString()}</span>;
}

// スクロールアニメーション用フック
function useFadeUp() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("visible");
          observer.unobserve(el);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
}

function FadeUp({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useFadeUp();
  return (
    <div ref={ref} className={`fade-up${className ? " " + className : ""}`}>
      {children}
    </div>
  );
}

export default function Home() {
  const [formStatus, setFormStatus] = useState<"idle" | "sending" | "sent">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus("sending");
    setTimeout(() => setFormStatus("sent"), 1000);
  };

  return (
    <>
      {/* TOP BAR */}
      <div className="topbar">
        <div className="left">
          <span>厚生労働省 有料職業紹介事業 許可番号 <span className="gold">14-ユ-302174</span></span>
          <span className="sep">／</span>
          <span>登録支援機関 25登-28（申請中）</span>
        </div>
        <div className="right">
          <a href="tel:042-716-0218">TEL <span className="gold">042-716-0218</span></a>
          <span className="sep">／</span>
          <a href="#contact">無料相談 — Free consultation</a>
        </div>
      </div>

      {/* NAV */}
      <nav>
        <a href="#" className="nav-logo">
          <span className="logo-mark mark" style={{ width: 34, height: 34 }}>
            <LogoMark />
          </span>
          <span className="word-wrap">
            <span className="wordmark">medi<span className="flow">flow</span></span>
            <span className="tagline">Flow for a Better Future</span>
          </span>
        </a>
        <ul className="nav-links">
          <li><a href="#philosophy"><span className="num">01 ―</span>理念</a></li>
          <li><a href="#why"><span className="num">02 ―</span>選ばれる理由</a></li>
          <li><a href="#services"><span className="num">03 ―</span>サービス</a></li>
          <li><a href="#team"><span className="num">04 ―</span>チーム</a></li>
          <li><a href="#contact"><span className="num">05 ―</span>お問い合わせ</a></li>
        </ul>
        <a href="#contact" className="nav-cta"><span>Contact us &nbsp;―&nbsp; 無料相談</span></a>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-watermark logo-mark" style={{ width: "62%", maxWidth: 880, opacity: 0.10 }}>
          <LogoMark style={{ width: "100%", height: "100%" }} />
        </div>
        <div className="hero-inner">
          <div className="hero-content">
            <div className="hero-eyebrow">Mediflow Inc. ― Since 2024</div>
            <div className="hero-en">Flow for a Better Future.</div>
            <h1 className="hero-title">
              <span className="light">人と世界を、</span><br />
              <span className="gradient">未来へつなぐ。</span><br />
              <span style={{ fontSize: "0.62em", letterSpacing: "0.08em" }}>外国人介護・医療人材を、定着までお届けする。</span>
            </h1>
            <p className="hero-sub">
              EPA・特定技能・在留資格の複雑な手続きから、入職後の生活サポートまで——<br />
              医療現場出身の専門チームが、施設の負担ゼロで本当に長く働ける人材をご紹介します。
            </p>
            <div className="hero-actions">
              <a href="#contact" className="btn-primary"><span>無料でご相談する</span><span className="arrow">→</span></a>
              <a href="#services" className="btn-ghost">サービス詳細を見る ―</a>
            </div>
          </div>

          <aside className="hero-credentials">
            <span className="cred-corner tl"></span>
            <span className="cred-corner tr"></span>
            <span className="cred-corner bl"></span>
            <span className="cred-corner br"></span>
            <div className="cred-label">Our Promise ・ 数字で見るMediflow</div>
            <div className="cred-title">業界平均の<br />1.5倍の定着率を。</div>
            <div className="cred-list">
              <div className="cred-item">
                <span className="cred-item-label">1年定着率</span>
                <span className="cred-item-value"><Counter target={90} /><span className="unit">%</span></span>
              </div>
              <div className="cred-item">
                <span className="cred-item-label">在籍人材</span>
                <span className="cred-item-value"><Counter target={60} /><span className="unit">名</span></span>
              </div>
              <div className="cred-item">
                <span className="cred-item-label">パートナー施設</span>
                <span className="cred-item-value"><Counter target={40} /><span className="unit">社</span></span>
              </div>
              <div className="cred-item">
                <span className="cred-item-label">EPAネットワーク</span>
                <span className="cred-item-value"><Counter target={1000} /><span className="unit">名</span></span>
              </div>
            </div>
            <div className="cred-permit">EST. <b>2024</b> ／ HEAD OFFICE <b>SAGAMIHARA</b></div>
          </aside>
        </div>
      </section>

      {/* TRUST STRIP */}
      <div className="trust">
        <div className="trust-inner">
          <span className="trust-label">— Our Credentials</span>
          <div className="trust-items">
            <div className="trust-item"><span className="dot"></span>有料職業紹介 許可取得済</div>
            <div className="trust-item"><span className="dot"></span>登録支援機関（申請中）</div>
            <div className="trust-item"><span className="dot"></span>医療・介護現場出身チーム</div>
            <div className="trust-item"><span className="dot"></span>ベトナム人スタッフ常駐</div>
            <div className="trust-item"><span className="dot"></span>完全成功報酬型</div>
          </div>
        </div>
      </div>

      {/* PHILOSOPHY */}
      <section className="philosophy" id="philosophy">
        <FadeUp className="philosophy-inner">
          <div className="phil-mark">
            <span className="logo-mark" style={{ width: 64, height: 64 }}><LogoMark /></span>
          </div>
          <div className="phil-en">— Flow for a Better Future. —</div>
          <h2 className="phil-jp">人と世界を、<br />未来へつなぐ。</h2>
          <div className="phil-rule"></div>
          <p className="phil-body">
            私たちMediflowは、医療と介護の最前線に立つすべての方々と、<br />
            国境を越えてやってきた人材の人生に、丁寧に向き合います。<br />
            「採用して終わり」ではなく、定着の先にある未来まで——<br />
            一人ひとりの志と、施設の信頼を、確かに次へと流していく。
          </p>
        </FadeUp>
      </section>

      {/* WHY */}
      <section className="why" id="why">
        <div className="container">
          <div className="why-grid">
            <FadeUp>
              <div className="section-eyebrow"><span className="num">02 / Reasons</span></div>
              <div className="section-title-en">Why Mediflow ― 選ばれる三つの理由</div>
              <h2 className="section-title">「採用して終わり」ではなく<br /><span className="it">定着まで</span>、共に走り続ける。</h2>
              <p className="section-sub">外国人材が辞めてしまう理由の多くは、日本語と生活環境の不安。Mediflowは採用前から入職後まで、現場の負担にならない支援の仕組みを設計しています。</p>
              <div className="why-feat-list">
                <div className="why-feat">
                  <span className="why-feat-num">01</span>
                  <div>
                    <h3 className="why-feat-title">現場を知る代表が、直接選定</h3>
                    <p className="why-feat-desc">10ヶ所以上の医療・介護現場で13年以上勤務した現役看護師が、「現場で本当に活躍できるか」という一点を見極めて、ご紹介します。</p>
                  </div>
                </div>
                <div className="why-feat">
                  <span className="why-feat-num">02</span>
                  <div>
                    <h3 className="why-feat-title">EPA・ベトナム人特化の独自ルート</h3>
                    <p className="why-feat-desc">ベトナム全国のEPA出身者コミュニティ（約1,000名）と直接の接点を持つ唯一の紹介会社。転職市場で最もレアなエリート層を、確実にお繋ぎします。</p>
                  </div>
                </div>
                <div className="why-feat">
                  <span className="why-feat-num">03</span>
                  <div>
                    <h3 className="why-feat-title">生活サポート・通訳まで完全一括</h3>
                    <p className="why-feat-desc">住居探し・生活ルール説明・医療通訳・行政手続きまで、外国人スタッフの不安を取り除き、施設担当者の負担を最小化します。</p>
                  </div>
                </div>
              </div>
            </FadeUp>

            <FadeUp>
              <div className="why-panel">
                <div className="why-panel-eyebrow">— Retention Rate</div>
                <div className="why-panel-title">業界平均を大きく上回る、<br />定着のクオリティ。</div>
                <div className="why-bignum">
                  <span className="n">90</span>
                  <span className="pct">%</span>
                </div>
                <div className="why-bignum-cap">— One year retention rate</div>
                <div className="why-bignum-jp">入職1年後定着率</div>
                <div className="why-bar"><div className="why-bar-fill"></div></div>
                <div className="why-bar-marks"><span>0</span><span>50%</span><span>100%</span></div>
                <div className="why-compare">
                  <div className="why-compare-cell">
                    <div className="why-compare-label">Industry Avg.</div>
                    <div className="why-compare-val">60<span style={{ fontSize: 14, color: "rgba(255,255,255,0.5)" }}>%</span></div>
                  </div>
                  <div className="why-compare-cell">
                    <div className="why-compare-label">Mediflow</div>
                    <div className="why-compare-val us">90<span style={{ fontSize: 14, color: "var(--mint)" }}>%</span></div>
                  </div>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="services" id="services">
        <div className="container">
          <FadeUp className="services-head">
            <div>
              <div className="section-eyebrow"><span className="num">03 / Services</span></div>
              <div className="section-title-en">Our Services ― 採用から定着まで、四つの完全サポート</div>
              <h2 className="section-title">採用から定着まで、<br /><span className="it">一気通貫で</span>支援する。</h2>
            </div>
            <p className="section-sub" style={{ textAlign: "right" }}>医療・介護に特化した4つのコアサービスで、施設様の採用課題に総合的にお応えします。</p>
          </FadeUp>

          <div className="services-grid">
            <FadeUp className="service-card">
              <div className="service-num">SERVICE I</div>
              <div className="service-icon">
                <svg viewBox="0 0 32 32" fill="none" stroke="currentColor">
                  <circle cx="11" cy="10" r="4" /><path d="M3 26v-2c0-3 3-5 8-5s8 2 8 5v2" />
                  <circle cx="22" cy="11" r="3" /><path d="M19 16c4 0 8 2 8 5v2" />
                </svg>
              </div>
              <h3 className="service-title">医療・介護人材の採用支援</h3>
              <div className="service-title-en">Recruiting Solutions</div>
              <p className="service-desc">EPA介護福祉士（エリート層）、看護・介護人材、特定技能介護人材のご紹介。履歴書だけでなく「現場で活躍できるか」を見極めた人材だけを、確かな審美眼でお繋ぎします。</p>
              <div className="service-tags">
                <span className="tag">EPA介護福祉士</span>
                <span className="tag">特定技能介護</span>
                <span className="tag">看護師</span>
                <span className="tag">完全成功報酬</span>
              </div>
            </FadeUp>

            <FadeUp className="service-card">
              <div className="service-num">SERVICE II</div>
              <div className="service-icon">
                <svg viewBox="0 0 32 32" fill="none" stroke="currentColor">
                  <rect x="6" y="4" width="20" height="24" rx="1" />
                  <path d="M11 10h10M11 15h10M11 20h6" />
                  <path d="M22 24l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3 className="service-title">ビザ手続き・行政対応</h3>
              <div className="service-title-en">Visa &amp; Administration</div>
              <p className="service-desc">在留資格変更・更新手続き・入管への申請サポートまで完全代行。複雑な手続きをすべて一括で行うため、施設側の事務負担を限りなくゼロに近づけます。</p>
              <div className="service-tags">
                <span className="tag">在留資格変更</span>
                <span className="tag">更新手続き</span>
                <span className="tag">入管申請</span>
                <span className="tag">一括代行</span>
              </div>
            </FadeUp>

            <FadeUp className="service-card">
              <div className="service-num">SERVICE III</div>
              <div className="service-icon">
                <svg viewBox="0 0 32 32" fill="none" stroke="currentColor">
                  <path d="M4 14L16 4l12 10v14H4z" />
                  <path d="M12 28v-8h8v8" />
                </svg>
              </div>
              <h3 className="service-title">生活サポート</h3>
              <div className="service-title-en">Life Support</div>
              <p className="service-desc">住居探し・契約同行・生活ルール説明・行政手続き・通院同行（医療通訳）まで対応。来日直後の不安を解消し、職場に早期定着できる環境をつくります。</p>
              <div className="service-tags">
                <span className="tag">住居探し</span>
                <span className="tag">医療通訳</span>
                <span className="tag">生活ルール指導</span>
                <span className="tag">行政手続き</span>
              </div>
            </FadeUp>

            <FadeUp className="service-card">
              <div className="service-num">SERVICE IV</div>
              <div className="service-icon">
                <svg viewBox="0 0 32 32" fill="none" stroke="currentColor">
                  <path d="M3 6h10a4 4 0 0 1 4 4v18a3 3 0 0 0-3-3H3z" />
                  <path d="M29 6H19a4 4 0 0 0-4 4v18a3 3 0 0 1 3-3h11z" />
                </svg>
              </div>
              <h3 className="service-title">日本語・介護教育</h3>
              <div className="service-title-en">Education Programs</div>
              <p className="service-desc">介護福祉士国家試験対策・日常会話・職場コミュニケーション・JLPT対策（N3〜N1）まで対応。すべての教材に介護施設での実例会話を取り入れた、独自カリキュラム。</p>
              <div className="service-tags">
                <span className="tag">介護福祉士試験対策</span>
                <span className="tag">JLPT N3〜N1</span>
                <span className="tag">職場コミュニケーション</span>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="process">
        <div className="container">
          <FadeUp className="process-head">
            <div className="section-eyebrow"><span className="num">04 / Process</span></div>
            <div className="section-title-en" style={{ color: "rgba(255,255,255,0.5)" }}>Process ― ご相談から内定までの流れ</div>
            <h2 className="section-title">最短2週間で、<br /><span className="it">候補者をご提案</span>します。</h2>
            <p className="section-sub">ご相談から内定まで、専任の担当者が完全に伴走いたします。</p>
          </FadeUp>

          <FadeUp className="process-rail">
            <div className="process-step">
              <div className="process-step-num">— Step I</div>
              <div className="process-step-dot">01</div>
              <h3 className="process-step-title">無料相談</h3>
              <p className="process-step-desc">採用条件・施設の状況をヒアリング。最適なプランをご提案いたします。</p>
            </div>
            <div className="process-step">
              <div className="process-step-num">— Step II</div>
              <div className="process-step-dot">02</div>
              <h3 className="process-step-title">候補者マッチング</h3>
              <p className="process-step-desc">EPAネットワークから厳選。スキル・性格・定着可能性を総合評価します。</p>
            </div>
            <div className="process-step">
              <div className="process-step-num">— Step III</div>
              <div className="process-step-dot">03</div>
              <h3 className="process-step-title">面接・選考</h3>
              <p className="process-step-desc">日本語通訳付きで面接をサポート。ビデオ面接にも柔軟に対応します。</p>
            </div>
            <div className="process-step">
              <div className="process-step-num">— Step IV</div>
              <div className="process-step-dot">04</div>
              <h3 className="process-step-title">入職・定着支援</h3>
              <p className="process-step-desc">入職後も生活・言語・職場環境のサポートを継続して提供します。</p>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* TEAM */}
      <section className="team" id="team">
        <div className="container">
          <FadeUp className="team-head">
            <div className="section-eyebrow"><span className="num">05 / Team</span></div>
            <div className="section-title-en">Our Team ― 現場を知るプロフェッショナル</div>
            <h2 className="section-title">確かな現場経験を背に、<br /><span className="it">真摯に</span>お応えする。</h2>
          </FadeUp>

          <div className="team-grid">
            <FadeUp className="team-card">
              <div className="team-top">
                <div className="team-photo"><span className="ph">T.N</span></div>
                <div className="team-intro">
                  <div className="team-name-en">Naruya Tsurumi</div>
                  <h3 className="team-name">靏見 成矢</h3>
                  <div className="team-role">代表取締役 ／ 看護師（RN）</div>
                </div>
              </div>
              <div className="team-body">
                <p className="team-quote">現場を知っているからこそ、本当に良い人材だけを、ご紹介します。</p>
                <p className="team-bio">13年以上の医療・介護現場経験を持つ現役看護師。精神科病院・特養・老健・訪問入浴・ツアーナースなど10ヶ所以上で勤務。「採用して終わり」ではなく、定着まで伴走することを信念に創業。</p>
                <div className="team-career">
                  <div className="team-career-title">— Career</div>
                  <div className="career-row"><span className="label">精神科病院</span><span className="val">千曲荘病院</span></div>
                  <div className="career-row"><span className="label">特別養護老人ホーム</span><span className="val">敬老園</span></div>
                  <div className="career-row"><span className="label">介護老人保健施設</span><span className="val">複数施設</span></div>
                  <div className="career-row"><span className="label">訪問入浴</span><span className="val">アスケアほか</span></div>
                </div>
              </div>
            </FadeUp>

            <FadeUp className="team-card">
              <div className="team-top">
                <div className="team-photo"><span className="ph">N.G</span></div>
                <div className="team-intro">
                  <div className="team-name-en">Nguyen</div>
                  <h3 className="team-name">グエン</h3>
                  <div className="team-role">EPA出身スタッフ ／ 介護福祉士</div>
                </div>
              </div>
              <div className="team-body">
                <p className="team-quote">自分が苦労した分、次の世代には不安なく働ける環境を、つくりたい。</p>
                <p className="team-bio">EPA制度で来日し、約6年間介護施設で勤務。JLPT N1合格・介護福祉士資格を保有。「私もできた」という実体験から、来日するベトナム人介護士のロールモデルとして活躍中。</p>
                <div className="team-career">
                  <div className="team-career-title">— Qualifications</div>
                  <div className="career-row"><span className="label">日本語能力試験</span><span className="val">JLPT N1 合格</span></div>
                  <div className="career-row"><span className="label">国家資格</span><span className="val">介護福祉士</span></div>
                  <div className="career-row"><span className="label">担当領域</span><span className="val">EPA出身者コミュニティ統括</span></div>
                  <div className="career-row"><span className="label">業務</span><span className="val">医療通訳・生活サポート</span></div>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="testimonial">
        <div className="container">
          <FadeUp className="testimonial-head">
            <div className="section-eyebrow"><span className="num">06 / Voices</span></div>
            <div className="section-title-en">Voices ― お客様・スタッフの声</div>
            <h2 className="section-title">現場から届いた、<br /><span className="it">確かな手応え</span>。</h2>
          </FadeUp>
          <div className="testimonial-grid">
            <FadeUp className="t-card">
              <div className="t-quote-mark">&ldquo;</div>
              <p className="t-text">他の紹介会社では「採用後は施設の問題」と言われましたが、Mediflowさんは入職後も定期的に連絡をくれて、スタッフのメンタルケアまでしてくれています。離職率が半分になりました。</p>
              <div className="t-author">
                <div className="t-avatar">K</div>
                <div>
                  <div className="t-name">K施設様</div>
                  <div className="t-meta">特別養護老人ホーム ／ 神奈川県 ／ 採用担当</div>
                </div>
              </div>
            </FadeUp>
            <FadeUp className="t-card">
              <div className="t-quote-mark">&ldquo;</div>
              <p className="t-text">日本語だけでなく介護の専門用語もしっかり指導してから来てくれるので、即戦力になりました。ベトナム人スタッフが常駐しているので利用者さんへの対応も安心です。</p>
              <div className="t-author">
                <div className="t-avatar">M</div>
                <div>
                  <div className="t-name">M施設様</div>
                  <div className="t-meta">デイサービス ／ 東京都 ／ 管理者</div>
                </div>
              </div>
            </FadeUp>
            <FadeUp className="t-card">
              <div className="t-quote-mark">&ldquo;</div>
              <p className="t-text">来日前から不安でしたが、住居探しから市役所の手続きまで全部一緒に来てくれました。日本での生活を安心して始められて、今は毎日楽しく働いています。</p>
              <div className="t-author">
                <div className="t-avatar">H</div>
                <div>
                  <div className="t-name">Hさん</div>
                  <div className="t-meta">ベトナム人介護福祉士 ／ 20代 ／ 特定技能</div>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <div className="cta-inner">
          <div>
            <div className="cta-eyebrow">Free Consultation ― 無料相談</div>
            <h2 className="cta-title">外国人介護人材採用の<br />お悩み、まずは気軽にご相談ください。</h2>
            <p className="cta-sub">「初めての外国人採用で何から始めればいい？」「EPA人材ってどんな人たちなの？」<br />どんな些細な疑問にも、現場を知る専門家が真摯にお答えします。完全無料・相談のみもOK。</p>
          </div>
          <div className="cta-actions">
            <a href="https://lin.ee/R3ytJln" className="cta-btn" target="_blank" rel="noopener noreferrer">
              <div className="left">
                <span className="label">LINEで相談する</span>
                <span className="value">@mediflow</span>
              </div>
              <span className="icon">→</span>
            </a>
            <a href="tel:042-716-0218" className="cta-btn">
              <div className="left">
                <span className="label">お電話でのご相談</span>
                <span className="value">042-716-0218</span>
              </div>
              <span className="icon">→</span>
            </a>
            <div className="cta-hours">RECEPTION ・ MON–SAT 9:00–18:00</div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact" id="contact">
        <div className="container">
          <div className="contact-grid">
            <FadeUp className="contact-form-wrap">
              <div className="form-head">
                <div className="info-eyebrow">— Inquiry Form</div>
                <h3 className="form-title">求人・採用のご相談</h3>
                <p className="form-sub">お気軽にお問い合わせください。1営業日以内にご連絡いたします。</p>
              </div>
              {formStatus === "sent" ? (
                <div style={{ textAlign: "center", padding: "48px 0", color: "var(--ink)" }}>
                  <div style={{ fontFamily: "var(--serif-en)", fontSize: 40, color: "var(--gold)", marginBottom: 16 }}>✓</div>
                  <p style={{ fontFamily: "var(--serif-jp)", fontSize: 18, marginBottom: 8 }}>送信ありがとうございました。</p>
                  <p style={{ fontSize: 13, color: "var(--text-muted)" }}>1営業日以内にご連絡いたします。</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label className="form-label">施設名・会社名 <span className="req">Required</span></label>
                    <input type="text" className="form-input" placeholder="例：〇〇特別養護老人ホーム" required />
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">お名前 <span className="req">Required</span></label>
                      <input type="text" className="form-input" placeholder="山田 太郎" required />
                    </div>
                    <div className="form-group">
                      <label className="form-label">電話番号 <span className="req">Required</span></label>
                      <input type="tel" className="form-input" placeholder="03-0000-0000" required />
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">メールアドレス <span className="req">Required</span></label>
                    <input type="email" className="form-input" placeholder="example@facility.jp" required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">採用をお考えの人材種別</label>
                    <select className="form-select">
                      <option value="">選択してください</option>
                      <option>EPA介護福祉士</option>
                      <option>特定技能介護</option>
                      <option>看護師・介護士（外国人）</option>
                      <option>その他・まだ決まっていない</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">ご相談内容</label>
                    <textarea className="form-textarea" placeholder="採用人数・時期・お悩みなど、何でもお書きください"></textarea>
                  </div>
                  <button type="submit" className="form-submit" disabled={formStatus === "sending"}>
                    <span>{formStatus === "sending" ? "送信中..." : "SEND MESSAGE　送信する　→"}</span>
                  </button>
                </form>
              )}
            </FadeUp>

            <FadeUp className="contact-info">
              <div className="info-eyebrow">— Company Information</div>
              <h3 className="info-title">会社情報・アクセス</h3>
              <p className="info-sub">お電話・LINEでのご相談も歓迎です。<br />まずはお気軽にお声がけください。</p>
              <div className="info-block">
                <div className="info-row">
                  <div className="info-row-label">Address</div>
                  <div className="info-row-val">神奈川県相模原市緑区橋本<br />3-27-6 S&amp;Yビル 5F</div>
                </div>
                <div className="info-row">
                  <div className="info-row-label">Telephone</div>
                  <div className="info-row-val"><span className="big">042-716-0218</span></div>
                </div>
                <div className="info-row">
                  <div className="info-row-label">Access</div>
                  <div className="info-row-val">JR・京王相模原線「橋本駅」<br />北口徒歩 2〜4 分</div>
                </div>
              </div>
              <div className="hours-block">
                <div className="hours-title">— Business Hours</div>
                <div className="hours-row">
                  <span className="hours-day">月・火・水・木・金</span>
                  <span className="hours-time">9:00 – 18:00 <span className="badge">OPEN</span></span>
                </div>
                <div className="hours-row">
                  <span className="hours-day">土曜日</span>
                  <span className="hours-time">9:00 – 18:00</span>
                </div>
                <div className="hours-row">
                  <span className="hours-day">日曜・祝日</span>
                  <span className="hours-closed">Closed</span>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="footer-top">
          <div className="footer-brand-block">
            <div className="footer-logo">
              <span className="logo-mark mark" style={{ width: 36, height: 36 }}><LogoMark /></span>
              <span className="word">medi<span className="flow">flow</span></span>
            </div>
            <div>
              <div className="footer-tag">— Flow for a Better Future.</div>
              <div className="footer-tag-jp">人と世界を、未来へつなぐ。</div>
            </div>
            <p className="footer-desc">医療・介護分野に特化した外国人人材紹介会社。EPA・特定技能・看護介護人材の採用から定着まで、完全一貫サポート。</p>
            <div className="footer-permit">
              EST. <b>2024</b><br />
              LICENSE NO. <b>14-ユ-302174</b><br />
              SUPPORT ORG. <b>25登-28（申請中）</b>
            </div>
          </div>
          <div>
            <div className="footer-col-title">— Services</div>
            <div className="footer-links">
              <a href="#services">人材採用支援</a>
              <a href="#services">ビザ・行政対応</a>
              <a href="#services">生活サポート</a>
              <a href="#services">日本語教育</a>
            </div>
          </div>
          <div>
            <div className="footer-col-title">— Information</div>
            <div className="footer-links">
              <a href="#contact">求人企業様へ</a>
              <a href="#contact">求職者様へ</a>
              <a href="#contact">採用成功ガイド</a>
              <a href="#contact">ブログ</a>
            </div>
          </div>
          <div>
            <div className="footer-col-title">— Company</div>
            <div className="footer-links">
              <a href="#philosophy">会社概要</a>
              <a href="#team">チーム紹介</a>
              <a href="#contact">プライバシーポリシー</a>
              <a href="#contact">利用規約</a>
              <a href="#contact">お問い合わせ</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 MEDIFLOW INC. ALL RIGHTS RESERVED.</span>
          <span>神奈川県相模原市緑区橋本 3-27-6 ／ S&amp;Y BLDG. 5F</span>
        </div>
      </footer>
    </>
  );
}
