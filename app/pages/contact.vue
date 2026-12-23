<script setup lang="ts">
useSeoMeta({
  title: 'Contact & Accès',
  description:
    "Maison Sankofa, Cocody — 166 Logements (Cité des Arts), près de l'INSAAC, Abidjan. Espace culturel : art, bibliothèque, actualités et boutique. Appelez le 07 88 61 62 62.",
})

const config = useRuntimeConfig()

const form = reactive({
  name: '',
  phone: '',
  subject: '',
  message: '',
})

const sent = ref(false)
const error = ref('')

const subjectOptions = [
  { value: 'evenement', label: "Inscription à un événement" },
  { value: 'visite', label: 'Visite de la Maison / bibliothèque' },
  { value: 'groupe', label: 'Groupe, école ou entreprise' },
  { value: 'autre', label: 'Autre demande' },
]

const submit = () => {
  if (!form.name || !form.phone || !form.message) {
    error.value = 'Merci de renseigner votre nom, votre numéro et votre message.'
    return
  }
  error.value = ''
  sent.value = true
}

const faq = [
  {
    title: 'Où se trouve la Maison Sankofa ?',
    content:
      "Nous sommes à Cocody, 166 Logements (Cité des Arts), Bâtiment F, Appartement 93, près de l'INSAAC. Appelez-nous au 07 88 61 62 62 et on vous guide pas à pas.",
  },
  {
    title: 'Quels sont vos horaires ?',
    content:
      "Mardi au vendredi : 10h – 19h. Samedi : 9h – 20h. Dimanche : 14h – 19h (dimanches culturels, entrée libre). Fermé le lundi.",
  },
  {
    title: "Faut-il réserver pour les événements ?",
    content:
      "Oui, les places sont limitées pour les causeries et ateliers. Réservez par téléphone ou WhatsApp au 07 88 61 62 62. Les dimanches culturels sont en entrée libre.",
  },
  {
    title: 'Accueillez-vous les écoles et les groupes ?',
    content:
      "Avec plaisir ! Classes vertes, groupes scolaires, sorties d'entreprise ou anniversaires enfants : nous montons un programme sur mesure (lecture, contes, causeries).",
  },
  {
    title: 'Peut-on organiser un anniversaire ou une privatisation ?',
    content:
      "Oui : notre espace de parole se privatise le week-end. Formule anniversaire avec animation culturelle et lecture de contes sur demande.",
  },
]
</script>

<template>
  <div class="page">
    <header class="page__hero pattern-akan">
      <div class="container">
        <span class="eyebrow">Contact & accès</span>
        <h1 class="page__title">Venez nous voir,<br />c'est chez nous</h1>
        <p class="page__lead">
          Un espace culturel à Cocody, près de l'INSAAC, où petits et grands se retrouvent pour
          lire, écouter et transmettre. Voici tout ce qu'il faut pour nous trouver et nous joindre.
        </p>
      </div>
    </header>

    <section class="section">
      <div class="container contact-grid">
        <!-- Coordonnées -->
        <div class="contact-info">
          <MskCard variant="elevated" class="contact-block">
            <h3>Nous trouver</h3>
            <ul class="contact-list">
              <li><span aria-hidden="true">📍</span> 166 Logements (Cité des Arts), Bât. F, Apt 93, près de l'INSAAC — Cocody, Abidjan</li>
              <li>
                <span aria-hidden="true">✆</span>
                <a :href="`tel:${config.public.phoneLink}`" class="text-or">{{ config.public.phone }}</a>
              </li>
              <li><span aria-hidden="true">✉️</span> {{ config.public.email }}</li>
              <li>
                <span aria-hidden="true">Instagram</span>
                <a :href="config.public.instagram" target="_blank" rel="noopener" class="text-or">@maison_sankofa_ci</a>
              </li>
            </ul>
          </MskCard>

          <!-- Carte Google Maps -->
          <MskCard variant="gold-border" class="contact-block map-card">
            <h3>La carte</h3>
            <div class="map-card__frame">
              <iframe
                :src="config.public.mapsEmbed"
                title="Localisation de la Maison Sankofa sur Google Maps"
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
                allowfullscreen
              />
            </div>
            <div class="map-card__actions">
              <MskButton :href="config.public.mapsDirections" target="_blank" size="sm">
                🧭 Ouvrir l'itinéraire
              </MskButton>
              <small>166 Logements (Cité des Arts), Bât. F, Apt 93 — près de l'INSAAC</small>
            </div>
          </MskCard>

          <MskCard variant="elevated" class="contact-block">
            <h3>Horaires</h3>
            <MskTimeline
              :steps="[
                { title: 'Mardi — Vendredi', description: '', time: '10h — 19h' },
                { title: 'Samedi', description: '', time: '9h — 20h' },
                { title: 'Dimanche (culturel, entrée libre)', description: '', time: '14h — 19h' },
                { title: 'Lundi', description: '', time: 'Fermé' },
              ]"
            />
          </MskCard>

          <MskAlert tone="or">
            Les places sont limitées pour les causeries et ateliers — réservez au
            <a :href="`tel:${config.public.phoneLink}`" class="text-or">{{ config.public.phone }}</a>.
          </MskAlert>
        </div>

        <!-- Formulaire -->
        <MskCard variant="gold-border" class="contact-form">
          <template v-if="!sent">
            <h3>Écrivez-nous</h3>
            <p class="contact-form__text">
              Une question, une réservation, un projet de groupe ? On vous répond sous 24 h.
            </p>
            <form @submit.prevent="submit">
              <div class="form-row">
                <MskInput v-model="form.name" label="Votre nom" placeholder="Ex : Aya Konan" required />
                <MskInput v-model="form.phone" label="Téléphone / WhatsApp" placeholder="07 XX XX XX XX" type="tel" required />
              </div>
              <MskSelect v-model="form.subject" label="Sujet" :options="subjectOptions" placeholder="Choisir un sujet" />
              <MskTextarea v-model="form.message" label="Votre message" placeholder="Bonjour Maison Sankofa..." :rows="5" required />
              <MskAlert v-if="error" tone="danger">{{ error }}</MskAlert>
              <MskButton type="submit" block>Envoyer le message</MskButton>
            </form>
          </template>

          <template v-else>
            <div class="sent">
              <span class="sent__icon" aria-hidden="true">✓</span>
              <h3>Message bien reçu !</h3>
              <p class="text-2">Merci {{ form.name }}, l'équipe de la Maison Sankofa vous répond très vite.</p>
              <MskButton variant="outline" @click="sent = false">Envoyer un autre message</MskButton>
            </div>
          </template>
        </MskCard>
      </div>
    </section>

    <!-- FAQ -->
    <section class="section section--alt">
      <div class="container faq">
        <MskSectionTitle
          eyebrow="Questions fréquentes"
          title="Tout ce qu'il faut savoir avant de venir"
        />
        <MskAccordion :items="faq" />
      </div>
    </section>
  </div>
</template>

<style scoped lang="scss">
.page {
  &__hero {
    padding: 80px 0 60px;
    border-bottom: 1px solid var(--msk-line-soft);
  }

  &__title {
    font-size: clamp(32px, 5vw, 52px);
    font-weight: 800;
    margin: 16px 0 14px;
  }

  &__lead {
    max-width: 620px;
    color: var(--msk-text-2);
    font-size: 17px;
    margin: 0;
  }
}

.section {
  padding: 56px 0;

  &--alt {
    background: var(--msk-bg-2);
    border-top: 1px solid var(--msk-line-soft);
    border-bottom: 1px solid var(--msk-line-soft);
  }
}

.contact-grid {
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  gap: 26px;
  align-items: start;
}

.contact-info {
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.contact-block {
  h3 {
    font-size: 20px;
    margin-bottom: 14px;
  }
}

.contact-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
  font-size: 15px;
  color: var(--msk-text-2);

  li {
    display: flex;
    gap: 10px;
    align-items: baseline;
  }

  li > span:first-child {
    color: var(--msk-or);
    flex-shrink: 0;
  }
}

.map-card {
  :deep(.msk-card__body) {
    padding: 18px 22px 20px;
  }

  &__frame {
    border-radius: var(--msk-r);
    overflow: hidden;
    border: 1px solid var(--msk-line-soft);
    margin: 6px 0 14px;

    iframe {
      display: block;
      width: 100%;
      height: 260px;
      border: 0;
      filter: saturate(0.85);
    }
  }

  &__actions {
    display: flex;
    align-items: center;
    gap: 14px;
    flex-wrap: wrap;

    small {
      color: var(--msk-text-3);
      font-size: 12.5px;
    }
  }
}

.contact-form {
  h3 {
    font-size: 22px;
  }

  &__text {
    color: var(--msk-text-2);
    font-size: 14.5px;
  }

  form {
    display: flex;
    flex-direction: column;
    gap: 16px;
    margin-top: 18px;
  }
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.sent {
  text-align: center;
  padding: 30px 10px;

  &__icon {
    display: grid;
    place-items: center;
    width: 64px;
    height: 64px;
    margin: 0 auto 16px;
    border-radius: 50%;
    background: var(--msk-or-soft);
    border: 1.5px solid var(--msk-or);
    color: var(--msk-or);
    font-size: 26px;
  }
}

.faq {
  max-width: 760px;
}

.text-2 {
  color: var(--msk-text-2);
}

@media (max-width: 900px) {
  .contact-grid {
    grid-template-columns: 1fr;
  }

  .form-row {
    grid-template-columns: 1fr;
  }
}
</style>
