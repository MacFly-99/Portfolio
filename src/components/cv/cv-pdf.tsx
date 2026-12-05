import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";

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

export const CVDocument = () => (
  <Document>
    <Page size="A4" style={styles.page}>
      {/* Colonne de gauche */}
      <View style={styles.leftColumn}>
        <Text style={styles.name}>Matteo</Text>
        <Text style={styles.name}>Ventura</Text>
        <Text style={styles.title}>Développeur Web Full Stack</Text>

        <Text style={styles.sectionTitle}>Contact</Text>
        <Text style={styles.contactText}>matteo.ventura1999@gmail.com</Text>
        <Text style={styles.contactText}>Annemasse, France</Text>
        <Text style={styles.contactText}>github.com/MacFly-99</Text>
        <Text style={styles.contactText}>linkedin.com/in/[MON_LINKEDIN]</Text>

        <Text style={styles.sectionTitle}>Compétences</Text>
        <View style={styles.skillContainer}>
          {[
            "React",
            "Next.js",
            "TypeScript",
            "JavaScript",
            "Tailwind",
            "Bootstrap",
            "Sass",
            "SCSS",
            "Node.js",
            "Express",
            "REST API",
            "Python",
            "PHP",
            "Symfony",
            "Java",
            "Spring",
            "MySQL",
            "MongoDB",
            "PostgreSQL",
            "Git",
            "Docker",
            "CI/CD",
            "Figma",
            "SEO",
            "Performance Web",
            "Tests Unitaires",
            "Tests d'Intégration",
            "Tests End-to-End",
            "Web Accessibility",
            "Responsive Design",
            "Mobile-First",
            "SSR",
            "SSG",
            "CSR",
            "Security",
          ].map((skill) => (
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
          Développeur passionné avec 2 années d&apos;expérience dans la création
          d&apos;applications web modernes, performantes et sécurisées.
          Particulièrement adepte du développement frontend avec React et
          Next.js, ainsi que du développement backend avec PHP/Symfony et Java
          Spring : je suis capable de gérer un projet de A à Z, de la conception
          de l&apos;architecture à la mise en production.
        </Text>

        <Text style={styles.sectionTitle}>Expériences Professionnelles</Text>

        <View style={styles.itemContainer}>
          <Text style={styles.jobTitle}>Développeur Web Frontend</Text>
          <Text style={styles.jobCompany}>
            MediStoreGE - Site Web vitrine pour matériel médical
          </Text>
          <Text style={styles.jobDate}>2026</Text>
          <View style={styles.bulletPoint}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.bulletText}>
              Développement d&apos;un site web vitrine avec Next.js.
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
              Mise en place de tests unitaires, d&apos;intégration et
              d&apos;e2e.
            </Text>
          </View>
          <View style={styles.bulletPoint}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.bulletText}>
              Mise en place d&apos;une sécurité robuste et documentation
              technique.
            </Text>
          </View>
        </View>

        <View style={styles.itemContainer}>
          <Text style={styles.jobTitle}>Développeur Web Frontend</Text>
          <Text style={styles.jobCompany}>
            Les Nuances du Plaisir - Site pour un sexothérapeute
          </Text>
          <Text style={styles.jobDate}>2026</Text>
          <View style={styles.bulletPoint}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.bulletText}>
              Développement d&apos;un site web vitrine avec Next.js.
            </Text>
          </View>
          <View style={styles.bulletPoint}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.bulletText}>
              Optimisation des performances et du SEO.
            </Text>
          </View>
          <View style={styles.bulletPoint}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.bulletText}>
              Mise en place de tests et d&apos;une sécurité robuste.
            </Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Projets Professionnels</Text>

        <View style={styles.itemContainer}>
          <Text style={styles.jobTitle}>Développeur Web Full Stack</Text>
          <Text style={styles.jobCompany}>
            Projet Personnel - Application SaaS (Devis, factures)
          </Text>
          <Text style={styles.jobDate}>2026 - Présent</Text>
          <View style={styles.bulletPoint}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.bulletText}>
              Développement d&apos;une application SaaS avec Next.js.
            </Text>
          </View>
          <View style={styles.bulletPoint}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.bulletText}>
              Optimisation des performances et du SEO.
            </Text>
          </View>
          <View style={styles.bulletPoint}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.bulletText}>
              Tests unitaires, intégration, e2e et sécurité robuste.
            </Text>
          </View>
        </View>

        <View style={styles.itemContainer}>
          <Text style={styles.jobTitle}>Développeur Web Full Stack</Text>
          <Text style={styles.jobCompany}>
            Projet Personnel - Plateforme e-commerce
          </Text>
          <Text style={styles.jobDate}>2026</Text>
          <View style={styles.bulletPoint}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.bulletText}>
              Développement d&apos;une plateforme e-commerce avec React et
              PHP/Symfony.
            </Text>
          </View>
          <View style={styles.bulletPoint}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.bulletText}>
              Optimisation des performances et du SEO.
            </Text>
          </View>
          <View style={styles.bulletPoint}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.bulletText}>
              Mise en place de tests unitaires et de CI/CD.
            </Text>
          </View>
        </View>

        <View style={styles.itemContainer}>
          <Text style={styles.jobTitle}>Développeur Web Backend</Text>
          <Text style={styles.jobCompany}>
            Projet Personnel - Application intranet de covoiturage
          </Text>
          <Text style={styles.jobDate}>2026</Text>
          <View style={styles.bulletPoint}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.bulletText}>
              Développement d&apos;une application intranet avec PHP et
              Bootstrap.
            </Text>
          </View>
          <View style={styles.bulletPoint}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.bulletText}>
              Optimisation des performances et du SEO.
            </Text>
          </View>
          <View style={styles.bulletPoint}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.bulletText}>
              Mise en place de tests et de CI/CD.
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
