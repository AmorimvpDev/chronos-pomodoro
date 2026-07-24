import styles from './Heading.module.css'

export function Heading() {
    //para botar duas classes:
    //return <h1 className={`${styles.heading} ${styles.cyan}`}>Olá, mundo!</h1>;

    //o className é pq esse é um arquivo "JS", mas funciona igual o class
                    //pegou a classe da pasta styles
  return <h1 className={styles.cyan}>Olá, mundo!</h1>;
}
