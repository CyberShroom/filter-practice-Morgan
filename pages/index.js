import Head from 'next/head';
import FilterList from '../components/FilterList';

export default function Home() {
  return (
    <>
      <Head>
        <title>Client-side Filter Practice</title>
      </Head>
      <main>
        <FilterList />
      </main>
    </>
  );
}
