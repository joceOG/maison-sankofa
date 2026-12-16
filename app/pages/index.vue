<script setup lang="ts">
import { games } from '~/data/games'
import { books } from '~/data/books'
import { events } from '~/data/events'
import { products } from '~/data/produits'

useSeoMeta({
  title: 'Accueil',
  description:
    "Maison Sankofa : centre culturel et ludique à Angré, Abidjan. Jeux traditionnels, bibliothèque ivoirienne, boutique d'artisanat et actualités culturelles. Préserver. Transmettre. Anticiper.",
})

const upcoming = events.filter((e) => !e.past).slice(0, 3)
const shopPreview = products.filter((p) => p.badge).slice(0, 4)

const parcours = [
  {
    title: "On welcome — vous entrez chez nous",
    description:
      "Poussez la porte d'Angré 8e tranche : coussins wax, tapis noir, bois brut. On vous fait visiter la ludothèque et la bibliothèque.",
    time: 'Étape 1',
  },
  {
    title: 'On choisit son voyage',
    description:
      "Une partie d'awalé, un album jeunesse lu à voix haute, une causerie littéraire ou une immersion dans une langue ivoirienne : à vous de composer.",
    time: 'Étape 2',
  },
  {
    title: 'On transmet',
    description:
      "Chaque visite nourrit notre bibliothèque, nos ateliers et nos artisans. Repartez avec plus qu'un souvenir : une histoire à raconter.",
    time: 'Étape 3',
  },
]
</script>

<template>
  <div>
    <HeroSection />
    <SpacesSection />

    <!-- Aperçu jeux -->
    <section class="section">
      <div class="container">
        <MskSectionTitle
          eyebrow="Collection de jeux"
          title="Le patrimoine ludique ivoirien"
          subtitle="Des jeux façonnés par des artisans ivoiriens, à découvrir pieds nus sur les coussins de la Maison."
        />
        <div class="grid-3">
          <GameCard v-for="game in games.slice(0, 3)" :key="game.id" :game="game" />
        </div>
        <div class="section__more">
          <MskButton to="/jeux" variant="outline">Tous les jeux</MskButton>
        </div>
      </div>
    </section>

    <!-- Aperçu boutique -->
    <section class="section section--alt">
      <div class="container">
        <MskSectionTitle
          eyebrow="Articles en vente"
          title="La boutique de la Maison"
          subtitle="Bois sculpté, wax, kente et jeux d'artisanat : chaque objet soutient nos artisans ivoiriens."
        />
        <div class="grid-4">
          <ProductCard v-for="product in shopPreview" :key="product.id" :product="product" />
        </div>
        <div class="section__more">
          <MskButton to="/articles">Toute la boutique</MskButton>
        </div>
      </div>
    </section>

    <!-- Aperçu bibliothèque -->
    <section class="section">
      <div class="container">
        <MskSectionTitle
          eyebrow="Bibliothèque"
          title="Des histoires qui parlent de nous"
          subtitle="BD, romans, livres d'histoire et albums jeunesse : notre étagère met la Côte d'Ivoire entre toutes les mains."
        />
        <div class="grid-4">
          <BookCard v-for="book in books.slice(0, 4)" :key="book.id" :book="book" />
        </div>
        <div class="section__more">
          <MskButton to="/bibliotheque" variant="outline">Parcourir la bibliothèque</MskButton>
        </div>
      </div>
    </section>

    <!-- Aperçu actualité -->
    <section class="section section--alt">
      <div class="container">
        <MskSectionTitle
          eyebrow="Actualité"
          title="Les prochains rendez-vous"
          subtitle="Causeries littéraires, immersions culturelles, escapades : il y a toujours un rendez-vous à la Maison."
        />
        <div class="grid-3">
          <EventCard v-for="event in upcoming" :key="event.id" :event="event" />
        </div>
        <div class="section__more">
          <MskButton to="/actualite">Voir toute l'actualité</MskButton>
        </div>
      </div>
    </section>

    <!-- Parcours -->
    <section class="section section--alt">
      <div class="container parcours">
        <div>
          <MskSectionTitle
            eyebrow="Comment ça marche"
            title="Trois temps, un voyage"
            subtitle="Chez nous, chaque visite est un petit voyage dans le temps et les terroirs de la Côte d'Ivoire."
            align="left"
          />
          <MskTimeline :steps="parcours" />
        </div>
        <div class="parcours__media">
          <img src="/images/photo-lecture.svg" alt="Lecture partagée à la Maison Sankofa" loading="lazy" />
        </div>
      </div>
    </section>

    <CtaSection />
  </div>
</template>

<style scoped lang="scss">
.section {
  padding: 70px 0 30px;

  &--alt {
    background: var(--msk-bg-2);
    border-top: 1px solid var(--msk-line-soft);
    border-bottom: 1px solid var(--msk-line-soft);
    padding: 70px 0 60px;
  }

  &__more {
    margin-top: 36px;
    text-align: center;
  }
}

.grid-3 {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
}

.grid-4 {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 22px;
}

.parcours {
  display: grid;
  grid-template-columns: 1fr 0.9fr;
  gap: 56px;
  align-items: center;

  &__media img {
    border-radius: var(--msk-r-lg);
    border: 1px solid var(--msk-line);
    box-shadow: var(--msk-shadow);
    aspect-ratio: 4 / 3.4;
    object-fit: cover;
    width: 100%;
  }
}

@media (max-width: 960px) {
  .grid-3,
  .grid-4 {
    grid-template-columns: 1fr;
  }

  .parcours {
    grid-template-columns: 1fr;
  }
}
</style>
