import Image from "next/image";
import { sitePath } from "../lib/site";

export default function NotFound() {
  return <div className="wrap section-block page-content error-page">
    <Image unoptimized src={sitePath("/media/nexustech-monogram.webp")} alt="" width={90} height={90} />
    <p className="eyebrow">Erro 404</p><h1>Página não encontrada</h1>
    <p className="lead">O endereço informado não está disponível no acervo.</p>
    <div className="actions"><a className="button primary" href={sitePath("/")}>Voltar ao início</a><a className="button" href={sitePath("/projetos/")}>Ver projetos</a></div>
  </div>;
}
