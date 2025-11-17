import Head from "next/head";
import Link from "next/link";
import Date from "../components/date";
import Layout, { siteTitle } from "../components/layout";
import utilStyles from "../styles/utils.module.css";
import { getSortedPostsData } from "../lib/posts";

export async function getStaticProps() {
  const allPostsData = getSortedPostsData();
  return {
    props: {
      allPostsData,
    },
  };
}

export default function Home({ allPostsData }) {
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section className={utilStyles.headingMd}>
        <p>
          Technical Consultant, Servant Leader for Nonprofits | ReactJS & Python
          Developer (certified) | Grant Writer (certified) | Machine Learning
          (ML) / Artificial Intelligence (Ai) Enthusiast (certified) | Currently
          pursuing Masters in Science Degree in Ai
        </p>

        <hr />

        <p>
          I am passionate about helping nonprofits and faith-based organizations
          serve their communities by providing, dedicated, IT services, data
          research using Artificial Intelligence (Ai), and acting a technical
          advisor to support programs.
        </p>
        <p>
          I can be reached on LinkedIn
          <a
            href="https://www.linkedin.com/in/websitesupport247/"
            target="_blank"
          >
            {" "}
            LinkedIn
          </a>{" "}
          or our website{" "}
          <a href="https://bcah99.org/" target="_blank">
            Blackbelt & Central Housing Authority Alabama.
          </a>
        </p>
      </section>

      <section className={`${utilStyles.headingMd} ${utilStyles.padding1px}`}>
        <h2 className={utilStyles.headingLg}>Blog</h2>
        <ul className={utilStyles.list}>
          {allPostsData.map(({ id, date, title }) => (
            <li className={utilStyles.listItem} key={id}>
              <Link href={`/posts/${id}`}>{title}</Link>
              <br />
              <small className={utilStyles.lightText}>
                <Date dateString={date} />
              </small>
            </li>
          ))}
        </ul>
      </section>
    </Layout>
  );
}
