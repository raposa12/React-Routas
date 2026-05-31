import React from 'react';
import styles from './Produtos.module.css';
import { Link } from 'react-router-dom';
import Head from './Head';

const Produtos = () => {
  //criei um estado que comeca com o valor null
  const [produtos, setProdutos] = React.useState(null);

  //consumindo uma api
  React.useEffect(() => {
    //chamando a api
    fetch('https://ranekapi.origamid.dev/json/api/produto')
      //convertendo a resposta o api
      .then((r) => r.json())
      //pedindo para exibir a  api
      .then((json) => setProdutos(json));
  }, []);

  //si o produto for null retorna null
  if (produtos === null) return null;
  return (
    <section className={styles.produtos + ' animeLeft'}>
      <Head title="Ranek" description="Descrição do site Ranek" />
      {/*percorrendo os produtos e exibindo os dados da api*/}
      {/*graças ao link quando clicar em um produto ele me redireciona para pagina do produto clicado e me mostra a descricao do produto.
       */}
      {produtos.map((produto) => (
        <Link to={`produto/${produto.id}`} key={produto.id}>
          <img src={produto.fotos[0].src} alt={produto.fotos[0].titulo} />
          <h1 className={styles.nome}>{produto.nome}</h1>
        </Link>
      ))}
    </section>
  );
};

export default Produtos;
