import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";
import { skillsData } from "@/lib/skills"; // Import ajouté

const styles = StyleSheet.create({
  page: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    fontFamily: "Helvetica",
  },
  leftColumn: {
    width: "32%",
    backgroundColor: "#F3F4F6",
    padding: 20,
    height: "100%",
  },
  rightColumn: { width: "68%", padding: 25, height: "100%" },

  name: {
    fontSize: 22,
    fontFamily: "Helvetica-Bold",
    marginBottom: 2,
    color: "#111827",
  },
  title: {
    fontSize: 12,
    color: "#3B82F6",
    marginBottom: 15,
    fontFamily: "Helvetica-Bold",
  },

  sectionTitle: {
    fontSize: 11,
    fontFamily: "Helvetica-Bold",
    color: "#111827",
    marginTop: 12,
    marginBottom: 6,
    textTransform: "uppercase",
    borderBottomWidth: 1,
    borderBottomColor: "#D1D5DB",
    paddingBottom: 3,
  },

  contactText: { fontSize: 8, color: "#4B5563", marginBottom: 4 },
  text: { fontSize: 8, color: "#374151", lineHeight: 1.4, marginBottom: 4 },

  skillContainer: { flexDirection: "row", flexWrap: "wrap", marginBottom: 8 },
  skillBadge: {
    backgroundColor: "#E5E7EB",
    borderRadius: 3,
    paddingVertical: 2,
    paddingHorizontal: 4,
    marginRight: 3,
    marginBottom: 3,
    fontSize: 7,
    color: "#374151",
  },

  jobTitle: { fontSize: 10, fontFamily: "Helvetica-Bold", color: "#111827" },
  jobCompany: { fontSize: 8, color: "#3B82F6", marginBottom: 2 },
  jobDate: { fontSize: 7, color: "#6B7280", marginBottom: 3 },
  bulletPoint: { flexDirection: "row", marginBottom: 2 },
  bullet: { width: 8, fontSize: 8, color: "#374151" },
  bulletText: { flex: 1, fontSize: 8, color: "#4B5563", lineHeight: 1.3 },

  itemContainer: { marginBottom: 8 },
});

export const CVDocument = () => {
  // On aplatit les compétences pour avoir une seule liste synchronisée
  const allSkills = skillsData.flatMap((category) => category.skills);

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Colonne de gauche */}
        <View style={styles.leftColumn}>
          <Text style={styles.name}>Matteo</Text>
          <Text style={styles.name}>DevWeb</Text>
          <Text style={styles.title}>Développeur Web Full Stack</Text>

          <Text style={styles.sectionTitle}>Contact</Text>
          <Text style={styles.contactText}>
            contact.matteo.devweb@gmail.com
          </Text>
          <Text style={styles.contactText}>Annemasse, France</Text>
          <Text style={styles.contactText}>github.com/MacFly-99</Text>
          <Text style={styles.contactText}>linkedin.com/in/[MON_LINKEDIN]</Text>
          <Text style={styles.contactText}>instagram.com/matteo.devweb</Text>

          <Text style={styles.sectionTitle}>Compétences</Text>
          <View style={styles.skillContainer}>
            {allSkills.map((skill) => (
              <Text key={skill} style={styles.skillBadge}>
                {skill}
              </Text>
            ))}
          </View>

          <Text style={styles.sectionTitle}>Langues</Text>
          <Text style={styles.text}>Français (Natif)</Text>
          <Text style={styles.text}>Anglais (Pro)</Text>
          <Text style={styles.text}>Italien (Intermédiaire)</Text>
          <Text style={styles.text}>Thailandais (Basique)</Text>
        </View>

        {/* Colonne de droite */}
        <View style={styles.rightColumn}>
          <Text style={styles.sectionTitle}>Profil</Text>
          <Text style={styles.text}>
            Développeur passionné avec 2 années d&apos;expérience dans la
            création d&apos;applications web modernes, performantes et
            sécurisées. Particulièrement adepte du développement frontend avec
            React et Next.js, ainsi que du développement backend avec
            PHP/Symfony et Java Spring : je suis capable de gérer un projet de A
            à Z, de la conception de l&apos;architecture à la mise en
            production.
          </Text>

          <Text style={styles.sectionTitle}>Expériences Professionnelles</Text>

          <View style={styles.itemContainer}>
            <Text style={styles.jobTitle}>
              Développeur Web Frontend (Freelance)
            </Text>
            <Text style={styles.jobCompany}>
              L&apos;Association Claie des Sens - Site vitrine
            </Text>
            <Text style={styles.jobDate}>2026</Text>
            <View style={styles.bulletPoint}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.bulletText}>
                Développement d&apos;un site web vitrine avec Next.js et
                Tailwind CSS.
              </Text>
            </View>
            <View style={styles.bulletPoint}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.bulletText}>
                Mise en place de la présentation de l&apos;association, des
                événements et du système d&apos;adhésion.
              </Text>
            </View>
            <View style={styles.bulletPoint}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.bulletText}>
                Optimisation des performances (Core Web Vitals) et du SEO local.
              </Text>
            </View>
          </View>

          <View style={styles.itemContainer}>
            <Text style={styles.jobTitle}>
              Développeur Web Frontend (Freelance)
            </Text>
            <Text style={styles.jobCompany}>
              Les Nuances du Plaisir - Site vitrine
            </Text>
            <Text style={styles.jobDate}>2026</Text>
            <View style={styles.bulletPoint}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.bulletText}>
                Développement d&apos;un site web vitrine avec Next.js et
                Tailwind CSS.
              </Text>
            </View>
            <View style={styles.bulletPoint}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.bulletText}>
                Optimisation des performances (Core Web Vitals) et du SEO.
              </Text>
            </View>
            <View style={styles.bulletPoint}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.bulletText}>
                Mise en place d&apos;une sécurité robuste (RGPD, CSP).
              </Text>
            </View>
          </View>

          <Text style={styles.sectionTitle}>
            Projets Professionnels & Personnels
          </Text>

          <View style={styles.itemContainer}>
            <Text style={styles.jobTitle}>Développeur Web Full Stack</Text>
            <Text style={styles.jobCompany}>
              DevFact-Flow - Application SaaS (Devis, factures)
            </Text>
            <Text style={styles.jobDate}>2026 - Présent</Text>
            <View style={styles.bulletPoint}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.bulletText}>
                Développement d&apos;une application SaaS avec Next.js,
                TypeScript et Prisma.
              </Text>
            </View>
            <View style={styles.bulletPoint}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.bulletText}>
                Gestion de base de données PostgreSQL, conteneurisation avec
                Docker.
              </Text>
            </View>
            <View style={styles.bulletPoint}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.bulletText}>
                Intégration de Redis pour la mise en cache et Resend pour les
                e-mails.
              </Text>
            </View>
          </View>

          <View style={styles.itemContainer}>
            <Text style={styles.jobTitle}>Développeur Web Full Stack</Text>
            <Text style={styles.jobCompany}>
              Car Palace - Plateforme E-commerce
            </Text>
            <Text style={styles.jobDate}>2026</Text>
            <View style={styles.bulletPoint}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.bulletText}>
                Développement d&apos;une plateforme e-commerce avec Next.js et
                Tailwind CSS.
              </Text>
            </View>
            <View style={styles.bulletPoint}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.bulletText}>
                Backend Python (FastAPI) pour la flexibilité et la fluidité des
                échanges.
              </Text>
            </View>
            <View style={styles.bulletPoint}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.bulletText}>
                Utilisation de SQLAlchemy pour la sécurité en base de données.
              </Text>
            </View>
          </View>

          <View style={styles.itemContainer}>
            <Text style={styles.jobTitle}>Développeur Web Backend</Text>
            <Text style={styles.jobCompany}>
              Touche Pas au Klaxon - Application Intranet
            </Text>
            <Text style={styles.jobDate}>2026</Text>
            <View style={styles.bulletPoint}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.bulletText}>
                Développement d&apos;une application intranet de covoiturage
                avec PHP.
              </Text>
            </View>
            <View style={styles.bulletPoint}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.bulletText}>
                Design frontend avec Bootstrap et SCSS, gestion PostgreSQL.
              </Text>
            </View>
            <View style={styles.bulletPoint}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.bulletText}>
                Déploiement sur Render et mise en place de CI/CD.
              </Text>
            </View>
          </View>

          <View style={styles.itemContainer}>
            <Text style={styles.jobTitle}>Développeur Web Frontend</Text>
            <Text style={styles.jobCompany}>
              Flyer DevWeb - Carte de visite virtuelle
            </Text>
            <Text style={styles.jobDate}>2026</Text>
            <View style={styles.bulletPoint}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.bulletText}>
                Création d&apos;un flyer de prestation codé avec Next.js et
                Tailwind CSS.
              </Text>
            </View>
            <View style={styles.bulletPoint}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.bulletText}>
                Approche &quot;Mobile-First&quot; pensée pour le partage sur les
                réseaux sociaux.
              </Text>
            </View>
          </View>

          <View style={styles.itemContainer}>
            <Text style={styles.jobTitle}>Développeur Web Full Stack</Text>
            <Text style={styles.jobCompany}>
              Buns-N-Sugar - Chaîne d&apos;applications
            </Text>
            <Text style={styles.jobDate}>En cours</Text>
            <View style={styles.bulletPoint}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.bulletText}>
                Développement d&apos;une chaîne d&apos;applications (style PCS)
                avec Next.js.
              </Text>
            </View>
            <View style={styles.bulletPoint}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.bulletText}>
                Backend Java / Spring Boot, base de données PostgreSQL et
                Docker.
              </Text>
            </View>
          </View>

          <Text style={styles.sectionTitle}>Formations</Text>

          <View style={styles.itemContainer}>
            <Text style={styles.jobTitle}>Licence en Développement Web</Text>
            <Text style={styles.jobCompany}>
              Centre Européen de Formation (CEF)
            </Text>
            <Text style={styles.jobDate}>2025 - 2027</Text>
          </View>
        </View>
      </Page>
    </Document>
  );
};
