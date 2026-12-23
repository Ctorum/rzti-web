import { contato, servicos, whatsapp } from "./content";

const externo = { target: "_blank", rel: "noopener noreferrer" };

export default function Home() {
  return (
    <>
      <a className="pular" href="#conteudo">Ir para o conteúdo</a>

      <header className="topo wrap">
        <a className="marca" href="#conteudo" aria-label="RZTI, início">RZTI</a>
        <nav aria-label="Principal">
          <a href="#servicos">Serviços</a>
          <a href="#sobre">Sobre</a>
          <a href="#contato">Contato</a>
        </nav>
      </header>

      <main id="conteudo">
        <section className="abertura wrap">
          <h1>Consultoria em TOTVS RM, da folha de pagamento ao banco de dados.</h1>
          <div className="linha">
            <p>
              A Rezende Tecnologia em Serviços implanta, customiza e dá suporte
              ao RM. São mais de 10 anos de mercado e mais de 300 projetos
              concluídos.
            </p>
            <a className="botao" href={whatsapp()} {...externo}>Conversar pelo WhatsApp</a>
          </div>
          <ul className="indice">
            {servicos.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`}>
                  <strong>{s.titulo}</strong>
                  <span>{s.resumo}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <div id="servicos" className="wrap">
          {servicos.map((s) => (
            <section key={s.id} id={s.id} className="secao">
              <div>
                <h2>{s.titulo}</h2>
                <p>{s.resumo}</p>
                <a href={whatsapp(s.assunto)} {...externo}>Perguntar sobre este serviço</a>
              </div>
              <div className="grupos">
                {s.grupos.map((g) => (
                  <div key={g.nome}>
                    <h3>{g.nome}</h3>
                    {"itens" in g && g.itens ? (
                      <ul>{g.itens.map((i) => <li key={i}>{i}</li>)}</ul>
                    ) : (
                      <p>{"texto" in g ? g.texto : null}</p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>

        <section id="sobre" className="sobre">
          <div className="wrap secao">
            <div>
              <h2>Sobre a RZTI</h2>
            </div>
            <div>
              <p className="destaque">
                Somos uma consultoria de sistemas de gestão, com atendimento
                próximo e soluções desenhadas para a rotina de cada cliente.
              </p>
              <dl>
                <dt>Conhecimento técnico</dt>
                <dd>Especialistas certificados em TOTVS RM, eSocial e bancos de dados.</dd>
                <dt>Sob medida</dt>
                <dd>Cada solução parte das necessidades e dos objetivos do seu negócio.</dd>
                <dt>Depois da implantação</dt>
                <dd>Suporte contínuo e acompanhamento para os sistemas seguirem funcionando bem.</dd>
              </dl>
            </div>
          </div>
        </section>

        <section id="contato" className="wrap secao">
          <div>
            <h2>Contato</h2>
            <p>Conte o que está travando no seu RM.</p>
          </div>
          <div>
            <address>
              <a href={`tel:${contato.tel}`}>{contato.telefone}</a>
              <a href={`mailto:${contato.email}`}>{contato.email}</a>
              <span>{contato.cidade}</span>
            </address>
            <a className="botao" href={whatsapp()} {...externo}>Conversar pelo WhatsApp</a>
          </div>
        </section>
      </main>

      <footer className="rodape wrap">
        © {new Date().getFullYear()} RZTI, Rezende Tecnologia em Serviços
      </footer>
    </>
  );
}
