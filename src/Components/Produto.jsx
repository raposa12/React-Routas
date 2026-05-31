import React from 'react';
import styles from './Produto.module.css';
import { useParams } from 'react-router-dom';
import Head from './Head';

const Produto = () => {
  //crie um estado que comeca com o valor null
  const [produto, setProduto] = React.useState(null);
  //estado de loading que é carregando...
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState(null);
  //graças ao use params eu consigo acessar os id dos produtos
  const { id } = useParams();

  React.useEffect(() => {
    //consumindo uma api
    async function fetchProduto(url) {
      try {
        setLoading(true);
        //chamando a api
        const response = await fetch(url);
        //convertendo a api
        const json = await response.json();
        //pedindo para exbir a api
        setProduto(json);
      } catch (erro) {
        setError('Um erro ocorreu');
      } finally {
        setLoading(false);
      }
    }

    //api com seus dados e id de cada produto
    fetchProduto(`https://ranekapi.origamid.dev/json/api/produto/${id}`);
  }, [id]);

  //si existe loading mostra carregando
  if (loading) return <div className="loading"></div>;
  //si existe erro retorna o erro
  if (error) return <p>{error}</p>;
  //si o produto for null retorna null
  if (produto === null) return null;
  return (
    <section className={styles.produto + ' animeLeft'}>
      <Head
        title={`Ranek | ${produto.nome}`}
        description={`Ranek | Esse é um produto ${produto.nome}`}
      />

      {/*percorrendo as fotos e exibindo as fotos*/}
      <div>
        {produto.fotos.map((foto) => (
          <img key={foto.src} src={foto.src} alt={foto.titulo} />
        ))}
      </div>
      {/*exibindo e mostrando os dados e descricao das api*/}
      <div>
        <h1>{produto.nome}</h1>
        <span className={styles.preco}>R$ {produto.preco}</span>
        <p className={styles.descricao}>{produto.descricao}</p>
      </div>
    </section>
  );
};

export default Produto;
