import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";
import { getCvFontConfig } from "@/lib/cv-fonts";

export interface CvEntry {
  role: string;
  company: string;
  date: string;
  bullets: string[];
}

export interface CvLang {
  name: string;
  level: string;
}

export interface CvMessages {
  title: string;
  subtitle: string;
  downloadPdf: string;
  role: string;
  contactTitle: string;
  location: string;
  skillsTitle: string;
  languagesTitle: string;
  profileTitle: string;
  profileText: string;
  experienceTitle: string;
  projectsTitle: string;
  educationTitle: string;
  langs: Record<string, CvLang>;
  exp: CvEntry[];
  proj: CvEntry[];
  edu: {
    degree: string;
    school: string;
    date: string;
  };
}

interface CVDocumentProps {
  locale: string;
  messages: CvMessages;
  skills: string[];
}

export const CVDocument = ({ locale, messages, skills }: CVDocumentProps) => {
  const { regular, bold, isRtl } = getCvFontConfig(locale);

  const styles = StyleSheet.create({
    page: {
      flexDirection: isRtl ? "row-reverse" : "row",
      backgroundColor: "#FFFFFF",
      fontFamily: regular,
      direction: isRtl ? "rtl" : "ltr",
    },
    leftColumn: {
      width: "32%",
      backgroundColor: "#F3F4F6",
      padding: 20,
      height: "100%",
      textAlign: isRtl ? "right" : "left",
    },
    rightColumn: {
      width: "68%",
      padding: 25,
      height: "100%",
      textAlign: isRtl ? "right" : "left",
    },

    name: {
      fontSize: 22,
      fontFamily: bold,
      marginBottom: 2,
      color: "#111827",
    },
    title: {
      fontSize: 12,
      color: "#3B82F6",
      marginBottom: 15,
      fontFamily: bold,
    },

    sectionTitle: {
      fontSize: 11,
      fontFamily: bold,
      color: "#111827",
      marginTop: 12,
      marginBottom: 6,
      textTransform: "uppercase",
      borderBottomWidth: 1,
      borderBottomColor: "#D1D5DB",
      paddingBottom: 3,
    },

    contactText: {
      fontSize: 8,
      color: "#4B5563",
      marginBottom: 4,
    },
    text: {
      fontSize: 8,
      color: "#374151",
      lineHeight: 1.4,
      marginBottom: 4,
    },

    skillContainer: {
      flexDirection: isRtl ? "row-reverse" : "row",
      flexWrap: "wrap",
      marginBottom: 8,
    },
    skillBadge: {
      backgroundColor: "#E5E7EB",
      borderRadius: 3,
      paddingVertical: 2,
      paddingHorizontal: 4,
      marginRight: isRtl ? 0 : 3,
      marginLeft: isRtl ? 3 : 0,
      marginBottom: 3,
      fontSize: 7,
      color: "#374151",
    },

    jobTitle: {
      fontSize: 10,
      fontFamily: bold,
      color: "#111827",
    },
    jobCompany: {
      fontSize: 8,
      color: "#3B82F6",
      marginBottom: 2,
    },
    jobDate: {
      fontSize: 7,
      color: "#6B7280",
      marginBottom: 3,
    },
    bulletPoint: {
      flexDirection: isRtl ? "row-reverse" : "row",
      marginBottom: 2,
    },
    bullet: {
      width: 8,
      fontSize: 8,
      color: "#374151",
      textAlign: isRtl ? "right" : "left",
    },
    bulletText: {
      flex: 1,
      fontSize: 8,
      color: "#4B5563",
      lineHeight: 1.3,
      textAlign: isRtl ? "right" : "left",
    },

    itemContainer: { marginBottom: 8 },
  });

  const renderBullet = (text: string, index: number) => (
    <View key={index} style={styles.bulletPoint}>
      <Text style={styles.bullet}>•</Text>
      <Text style={styles.bulletText}>{text}</Text>
    </View>
  );

  return (
    <Document title={`CV - Matteo DevWeb (${locale})`}>
      <Page size="A4" style={styles.page}>
        {/* Colonne de gauche */}
        <View style={styles.leftColumn}>
          <Text style={styles.name}>Matteo</Text>
          <Text style={styles.name}>DevWeb</Text>
          <Text style={styles.title}>{messages.role}</Text>

          <Text style={styles.sectionTitle}>{messages.contactTitle}</Text>
          <Text style={styles.contactText}>
            contact.matteo.devweb@gmail.com
          </Text>
          <Text style={styles.contactText}>{messages.location}</Text>
          <Text style={styles.contactText}>github.com/MacFly-99</Text>
          <Text style={styles.contactText}>instagram.com/matteo.devweb</Text>

          <Text style={styles.sectionTitle}>{messages.skillsTitle}</Text>
          <View style={styles.skillContainer}>
            {skills.map((skill) => (
              <Text key={skill} style={styles.skillBadge}>
                {skill}
              </Text>
            ))}
          </View>

          <Text style={styles.sectionTitle}>{messages.languagesTitle}</Text>
          {Object.values(messages.langs).map((lang) => (
            <Text key={lang.name} style={styles.text}>
              {lang.name} ({lang.level})
            </Text>
          ))}
        </View>

        {/* Colonne de droite */}
        <View style={styles.rightColumn}>
          <Text style={styles.sectionTitle}>{messages.profileTitle}</Text>
          <Text style={styles.text}>{messages.profileText}</Text>

          <Text style={styles.sectionTitle}>{messages.experienceTitle}</Text>

          {messages.exp.map((item, idx) => (
            <View key={idx} style={styles.itemContainer}>
              <Text style={styles.jobTitle}>{item.role}</Text>
              <Text style={styles.jobCompany}>{item.company}</Text>
              <Text style={styles.jobDate}>{item.date}</Text>
              {item.bullets.map((b, i) => renderBullet(b, i))}
            </View>
          ))}

          <Text style={styles.sectionTitle}>{messages.projectsTitle}</Text>

          {messages.proj.map((item, idx) => (
            <View key={idx} style={styles.itemContainer}>
              <Text style={styles.jobTitle}>{item.role}</Text>
              <Text style={styles.jobCompany}>{item.company}</Text>
              <Text style={styles.jobDate}>{item.date}</Text>
              {item.bullets.map((b, i) => renderBullet(b, i))}
            </View>
          ))}

          <Text style={styles.sectionTitle}>{messages.educationTitle}</Text>

          <View style={styles.itemContainer}>
            <Text style={styles.jobTitle}>{messages.edu.degree}</Text>
            <Text style={styles.jobCompany}>{messages.edu.school}</Text>
            <Text style={styles.jobDate}>{messages.edu.date}</Text>
          </View>
        </View>
      </Page>
    </Document>
  );
};
