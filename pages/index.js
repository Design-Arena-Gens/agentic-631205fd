import Head from "next/head";
import { useEffect, useMemo, useState } from "react";

const CHECKOUT_URL = "https://pay.hotmart.com/EXEMPLO39";

export default function Home() {
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });

  const deadline = useMemo(() => {
    const now = new Date();
    const endOfDay = new Date(now);
    endOfDay.setHours(23, 59, 59, 999);
    if (endOfDay.getTime() - now.getTime() < 1000 * 60 * 10) {
      endOfDay.setDate(endOfDay.getDate() + 1);
      endOfDay.setHours(12, 0, 0, 0);
    }
    return endOfDay.getTime();
  }, []);

  useEffect(() => {
    const updateCountdown = () => {
      const now = Date.now();
      const diff = deadline - now;
      if (diff <= 0) {
        setTimeLeft({ hours: 0, minutes: 0, seconds: 0 });
        return;
      }
      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);
      setTimeLeft({ hours, minutes, seconds });
    };

    updateCountdown();
    const timer = setInterval(updateCountdown, 1000);
    return () => clearInterval(timer);
  }, [deadline]);

  return (
    <>
      <Head>
        <title>Emagreça Comendo - Oferta Especial R$ 39</title>
      </Head>
      <div className="urgency-bar">
        🔥 Oferta termina em{" "}
        <strong>
          {String(timeLeft.hours).padStart(2, "0")}:
          {String(timeLeft.minutes).padStart(2, "0")}:
          {String(timeLeft.seconds).padStart(2, "0")}
        </strong>{" "}
        | Acesso completo + bônus exclusivos
      </div>
      <main>
        <section className="hero">
          <div className="hero-text">
            <p className="badge">Método testado por mais de 14.000 alunas</p>
            <h1>
              <span>Emagreça Comendo</span> alimentos que você ama – sem passar
              fome ou viver de salada!
            </h1>
            <p className="subtitle">
              O programa completo com cardápios flexíveis, plano estratégico de 4
              semanas e acompanhamento para você perder até 6kg em 30 dias, com
              saúde e prazer.
            </p>
            <div className="price-box" id="oferta">
              <p className="old-price">de R$ 297 por</p>
              <p className="new-price">R$ 39</p>
              <p className="price-caption">
                pagamento único | acesso imediato | garantia 30 dias
              </p>
            </div>
            <a className="cta-button" href={CHECKOUT_URL}>
              QUERO APROVEITAR A OFERTA
            </a>
            <p className="cta-guarantee">
              Compra 100% segura · Acesso imediato por e-mail
            </p>
            <div className="reassurance">
              <div>
                <span>🍽️</span>
                <strong>Cardápios reais</strong>
                <p>Receitas fáceis e saborosas para o dia a dia corrido.</p>
              </div>
              <div>
                <span>📲</span>
                <strong>Aulas rápidas</strong>
                <p>Aprenda no seu tempo com vídeos objetivos e checklists.</p>
              </div>
              <div>
                <span>💪</span>
                <strong>Resultados de verdade</strong>
                <p>Plano validado por nutricionistas e coach comportamental.</p>
              </div>
            </div>
          </div>
          <div className="hero-card">
            <div className="hero-card-inner">
              <p className="hero-card-title">O que você recebe:</p>
              <ul>
                <li>📘 Guia completo Emagreça Comendo (PDF interativo)</li>
                <li>🗓️ Planner alimentar de 4 semanas para imprimir</li>
                <li>🎥 12 aulas em vídeo com estratégias que funcionam</li>
                <li>🍰 Cardápio flexível com sobremesas fit irresistíveis</li>
                <li>🧠 Treinamento mental para controlar a ansiedade</li>
                <li>🎯 Desafio “21 dias sem culpa” + comunidade exclusiva</li>
              </ul>
              <a className="secondary-cta" href={CHECKOUT_URL}>
                GARANTIR ACESSO
              </a>
              <p className="card-note">
                *Bônus liberados somente para as 150 primeiras compradoras.
              </p>
            </div>
          </div>
        </section>

        <section className="proof-section">
          <h2>Transformações reais de mulheres comuns</h2>
          <p className="section-intro">
            Nada de promessas mirabolantes: os resultados chegam porque você vai
            aprender a comer com inteligência, respeitando a sua rotina.
          </p>
          <div className="results-grid">
            <article>
              <header>
                <h3>Camila · -5,2kg em 28 dias</h3>
                <span>“Nunca imaginei emagrecer comendo pão no café.”</span>
              </header>
              <p>
                “O método abriu minha mente. Hoje eu sei montar pratos
                equilibrados, parei de beliscar e cancelei a assinatura de apps
                de delivery. Minha autoestima mudou completamente!”
              </p>
            </article>
            <article>
              <header>
                <h3>Priscila · Manequim 46 → 42</h3>
                <span>“Voltei a usar jeans sem elástico.”</span>
              </header>
              <p>
                “O cardápio é gostoso e adaptável. Anoto tudo no planner e sigo
                mesmo nos dias corridos. Já recomendei para minhas amigas.”{" "}
              </p>
            </article>
            <article>
              <header>
                <h3>Patrícia · -7cm de cintura</h3>
                <span>“Adeus efeito sanfona!”</span>
              </header>
              <p>
                “Aprendi a identificar gatilhos emocionais e hoje faço escolhas
                conscientes. Em 2 semanas as pessoas já notavam diferença.”{" "}
              </p>
            </article>
          </div>
        </section>

        <section className="method-section">
          <div className="method-text">
            <h2>Por que o Emagreça Comendo funciona?</h2>
            <ul>
              <li>
                <strong>Método 80/20 inteligente:</strong> você aprende a equilibrar
                refeições estratégicas com momentos de prazer, sem sabotagem.
              </li>
              <li>
                <strong>Macros na prática:</strong> combinação exata de proteínas,
                carboidratos e gorduras que aceleram o emagrecimento.
              </li>
              <li>
                <strong>Pare de contar calorias:</strong> priorize combinações que
                dão saciedade e cuidam da sua saúde metabólica.
              </li>
              <li>
                <strong>Ferramentas comportamentais:</strong> exercícios para
                vencer compulsão, ansiedade e culpa ao comer.
              </li>
            </ul>
          </div>
          <div className="method-card">
            <h3>Cardápio de uma semana exemplo</h3>
            <div className="menu-grid">
              <div>
                <strong>Café da manhã</strong>
                <p>Panqueca de banana com pasta de amendoim + café com canela.</p>
              </div>
              <div>
                <strong>Almoço</strong>
                <p>Arroz integral cremoso com frango desfiado e salada crocante.</p>
              </div>
              <div>
                <strong>Lanche</strong>
                <p>Mousse protéica de cacau com frutas vermelhas.</p>
              </div>
              <div>
                <strong>Jantar</strong>
                <p>Tilápia ao forno com legumes coloridos e molho cítrico.</p>
              </div>
              <div>
                <strong>Doce liberado</strong>
                <p>Cheesecake gelado de morango só com ingredientes naturais.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="bonus-section">
          <h2>Bônus imperdíveis liberados hoje</h2>
          <div className="bonus-grid">
            {[
              {
                title: "Aulas de treinos express (15 min)",
                desc: "Protocolos HIIT e alongamentos para acelerar a queima mesmo em casa.",
              },
              {
                title: "Cardápio low-cost",
                desc: "Receitas econômicas e fáceis com ingredientes que você já tem.",
              },
              {
                title: "Guia SOS TPM & Ansiedade",
                desc: "Ferramentas para atravessar os dias difíceis sem jacar.",
              },
              {
                title: "Checklist do mercado inteligente",
                desc: "Lista pronta com combinações certeiras para abastecer a geladeira.",
              },
            ].map((item) => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>
          <a className="cta-button alt" href={CHECKOUT_URL}>
            SIM, QUERO TUDO POR R$ 39
          </a>
          <p className="spots-note">
            Restam <strong>27</strong> vagas com acesso aos bônus e comunidade privada.
          </p>
        </section>

        <section className="guarantee-section">
          <div className="guarantee-card">
            <h2>Garantia incondicional de 30 dias</h2>
            <p>
              Experimente o programa completo, sem risco nenhum. Se você não
              sentir evolução nos primeiros 30 dias, basta enviar um e-mail e
              devolvemos 100% do seu investimento. Simples assim.
            </p>
            <a className="cta-button" href={CHECKOUT_URL}>
              QUERO TESTAR SEM RISCO
            </a>
          </div>
        </section>

        <section className="faq-section">
          <h2>Perguntas frequentes</h2>
          <div className="faq-grid">
            {[
              {
                question: "Em quanto tempo recebo o acesso?",
                answer:
                  "Liberamos tudo imediatamente após a confirmação de pagamento. Você recebe um e-mail com login e senha para entrar na plataforma.",
              },
              {
                question: "Preciso cozinhar todos os dias?",
                answer:
                  "Você aprende técnicas de batch cooking e organização para preparar tudo em 1 dia e consumir ao longo da semana, inclusive opções congeláveis.",
              },
              {
                question: "Funciona se eu trabalho fora?",
                answer:
                  "Sim! O plano foi pensado para mulheres com rotina corrida, com sugestões de marmitas, lanches rápidos e substituições inteligentes.",
              },
              {
                question: "Posso adaptar às minhas restrições?",
                answer:
                  "Temos orientações para vegetarianas, intolerância à lactose e glúten, além de substituições com legenda completa.",
              },
              {
                question: "Homens também podem participar?",
                answer:
                  "O método foi desenvolvido para mulheres, mas os princípios podem ser aplicados por qualquer pessoa que queira emagrecer com equilíbrio.",
              },
              {
                question: "Quais são as formas de pagamento?",
                answer:
                  "Cartão de crédito, pix ou boleto. No cartão você pode parcelar em até 4x com juros da plataforma.",
              },
            ].map((item) => (
              <article key={item.question}>
                <h3>{item.question}</h3>
                <p>{item.answer}</p>
              </article>
            ))}
          </div>
          <a className="cta-button alt" href={CHECKOUT_URL}>
            GARANTIR MINHA VAGA AGORA
          </a>
        </section>
      </main>

      <footer className="footer">
        <div>
          <p className="footer-title">Emagreça Comendo</p>
          <p>
            Programa nutricional e comportamental para mulheres que querem
            resultados definitivos sem dietas restritivas.
          </p>
        </div>
        <div>
          <p>
            © {new Date().getFullYear()} Emagreça Comendo · Todos os direitos
            reservados · CNPJ 00.000.000/0000-00
          </p>
          <a href="#oferta">Política de privacidade</a> ·{" "}
          <a href="#oferta">Termos de uso</a>
        </div>
      </footer>

      <style jsx>{`
        main {
          padding: 100px 24px 120px;
          max-width: 1160px;
          margin: 0 auto;
        }

        .urgency-bar {
          position: fixed;
          top: 0;
          width: 100%;
          background: linear-gradient(90deg, #ff3333, #ff8a33);
          color: #fff;
          padding: 10px;
          z-index: 9999;
          text-align: center;
          font-weight: 700;
          letter-spacing: 0.02em;
        }

        .hero {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 32px;
          align-items: center;
        }

        .hero-text h1 {
          font-size: clamp(2.4rem, 4vw, 3.4rem);
          line-height: 1.05;
          margin: 16px 0 10px;
        }

        .hero-text h1 span {
          color: #00c851;
        }

        .badge {
          display: inline-block;
          background: rgba(0, 200, 81, 0.1);
          color: #00a344;
          padding: 8px 16px;
          border-radius: 999px;
          font-weight: 600;
        }

        .subtitle {
          font-size: 1.1rem;
          color: #3c3c3c;
          max-width: 520px;
        }

        .price-box {
          background: #fff3cd;
          border: 3px dashed #ffd93d;
          padding: 30px;
          text-align: center;
          margin: 30px 0;
          border-radius: 24px;
          box-shadow: 0 10px 30px rgba(255, 189, 57, 0.18);
        }

        .old-price {
          text-decoration: line-through;
          color: #999;
          font-size: 1.5em;
          margin: 0;
        }

        .new-price {
          color: #00c851;
          font-size: 3em;
          font-weight: bold;
          margin: 4px 0;
        }

        .price-caption {
          margin: 0;
          color: #775f00;
          font-weight: 600;
          letter-spacing: 0.04em;
        }

        .cta-button {
          display: inline-block;
          background: #00c851;
          color: white;
          padding: 20px 40px;
          font-size: 1.3em;
          border: none;
          border-radius: 50px;
          cursor: pointer;
          animation: pulse 2s infinite;
          box-shadow: 0 5px 15px rgba(0, 200, 81, 0.4);
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.08em;
        }

        .cta-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 25px rgba(0, 200, 81, 0.45);
        }

        .cta-button.alt {
          background: #ff6b00;
          box-shadow: 0 5px 15px rgba(255, 107, 0, 0.35);
        }

        .cta-button.alt:hover {
          box-shadow: 0 12px 25px rgba(255, 107, 0, 0.4);
        }

        .cta-guarantee {
          font-size: 0.95rem;
          color: #5f5f5f;
          margin-top: 12px;
        }

        .reassurance {
          display: grid;
          gap: 18px;
          margin-top: 32px;
          grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
        }

        .reassurance div {
          background: #fff;
          padding: 18px;
          border-radius: 16px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
        }

        .reassurance span {
          font-size: 1.8rem;
        }

        .reassurance strong {
          display: block;
          margin: 10px 0 6px;
          color: #1f1f1f;
        }

        .hero-card {
          position: relative;
        }

        .hero-card::before {
          content: "";
          position: absolute;
          inset: -40px -30px -30px -30px;
          background: radial-gradient(circle at top, rgba(0, 200, 81, 0.15), transparent 60%);
          filter: blur(12px);
          z-index: -1;
        }

        .hero-card-inner {
          background: #ffffff;
          border-radius: 28px;
          padding: 32px;
          border: 1px solid rgba(0, 200, 81, 0.18);
          box-shadow: 0 25px 60px rgba(0, 60, 30, 0.09);
        }

        .hero-card-title {
          text-transform: uppercase;
          color: #00a344;
          font-weight: 700;
          letter-spacing: 0.1em;
        }

        .hero-card ul {
          list-style: none;
          padding: 0;
          margin: 24px 0;
          display: grid;
          gap: 12px;
        }

        .hero-card li {
          background: rgba(0, 200, 81, 0.06);
          border-radius: 14px;
          padding: 14px 18px;
          font-weight: 500;
          color: #164a32;
        }

        .secondary-cta {
          display: block;
          text-align: center;
          background: #004d34;
          color: #fff;
          padding: 16px;
          border-radius: 50px;
          font-weight: 700;
          letter-spacing: 0.08em;
          margin-bottom: 12px;
        }

        .secondary-cta:hover {
          background: #003724;
        }

        .card-note {
          font-size: 0.85rem;
          color: #666;
          text-align: center;
        }

        .proof-section {
          margin-top: 120px;
          text-align: center;
        }

        .proof-section h2,
        .method-section h2,
        .bonus-section h2,
        .guarantee-section h2,
        .faq-section h2 {
          font-size: clamp(2rem, 3vw, 2.8rem);
          margin-bottom: 18px;
        }

        .section-intro {
          max-width: 580px;
          margin: 0 auto 40px;
          color: #5b5b5b;
        }

        .results-grid {
          display: grid;
          gap: 24px;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
        }

        .results-grid article {
          background: #fff;
          border-radius: 24px;
          padding: 26px;
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.08);
          text-align: left;
        }

        .results-grid header h3 {
          margin: 0;
          font-size: 1.15rem;
        }

        .results-grid header span {
          display: block;
          color: #00a344;
          font-weight: 600;
          margin-top: 4px;
        }

        .method-section {
          margin-top: 120px;
          display: grid;
          gap: 40px;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
        }

        .method-text ul {
          list-style: none;
          padding: 0;
          display: grid;
          gap: 18px;
        }

        .method-text li {
          background: #fff;
          padding: 20px;
          border-radius: 20px;
          box-shadow: 0 18px 45px rgba(0, 0, 0, 0.06);
        }

        .method-text strong {
          color: #00a344;
        }

        .method-card {
          background: linear-gradient(160deg, #f6fffa, #ffffff 60%);
          border-radius: 24px;
          padding: 26px;
          border: 1px solid rgba(0, 200, 81, 0.18);
          box-shadow: 0 18px 40px rgba(0, 60, 30, 0.08);
        }

        .menu-grid {
          display: grid;
          gap: 18px;
          margin-top: 18px;
        }

        .menu-grid div {
          background: rgba(0, 200, 81, 0.08);
          padding: 16px;
          border-radius: 18px;
        }

        .bonus-section {
          margin-top: 120px;
          text-align: center;
        }

        .bonus-grid {
          display: grid;
          gap: 24px;
          margin: 40px 0;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
        }

        .bonus-grid article {
          background: #fff;
          border-radius: 20px;
          padding: 24px;
          border: 1px solid rgba(255, 107, 0, 0.2);
          box-shadow: 0 18px 40px rgba(170, 70, 0, 0.1);
        }

        .bonus-grid h3 {
          margin-top: 0;
          color: #ff6b00;
        }

        .spots-note {
          margin-top: 18px;
          font-weight: 600;
          color: #c54400;
        }

        .guarantee-section {
          margin: 140px auto 0;
          max-width: 760px;
        }

        .guarantee-card {
          background: linear-gradient(140deg, #004d34, #007a4d);
          color: #fff;
          padding: 42px;
          border-radius: 36px;
          text-align: center;
          box-shadow: 0 28px 65px rgba(0, 0, 0, 0.25);
        }

        .guarantee-card .cta-button {
          margin-top: 24px;
          background: #ffd93d;
          color: #2a2500;
          box-shadow: 0 12px 30px rgba(255, 217, 61, 0.3);
        }

        .faq-section {
          margin-top: 140px;
          text-align: center;
        }

        .faq-grid {
          display: grid;
          gap: 22px;
          margin: 36px 0 48px;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
        }

        .faq-grid article {
          text-align: left;
          background: #fff;
          border-radius: 20px;
          padding: 24px;
          box-shadow: 0 16px 40px rgba(0, 0, 0, 0.07);
        }

        .faq-grid h3 {
          margin-top: 0;
          color: #00a344;
        }

        .footer {
          background: #0f1f17;
          color: #fff;
          padding: 40px 24px;
          display: grid;
          gap: 24px;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          margin-top: 140px;
        }

        .footer-title {
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
        }

        .footer a {
          color: #87f3bf;
          font-weight: 500;
        }

        @keyframes pulse {
          0%,
          100% {
            transform: scale(1);
            box-shadow: 0 5px 15px rgba(0, 200, 81, 0.4);
          }
          50% {
            transform: scale(1.03);
            box-shadow: 0 8px 25px rgba(0, 200, 81, 0.55);
          }
        }

        @media (max-width: 720px) {
          main {
            padding: 120px 18px 80px;
          }

          .urgency-bar {
            font-size: 0.9rem;
            padding: 12px 18px;
          }

          .cta-button {
            width: 100%;
            text-align: center;
          }

          .hero-card::before {
            inset: -20px;
          }
        }
      `}</style>
    </>
  );
}
