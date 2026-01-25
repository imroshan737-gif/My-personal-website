import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Trophy, Award, Users, Calendar, Rocket, BookOpen } from "lucide-react";
import { LucideIcon } from "lucide-react";

interface Activity {
  id: string;
  title: string;
  description: string;
  category: string;
  date_text?: string;
  icon: string;
}

// Default activities to display when database is empty
const defaultActivities: Activity[] = [
  {
    id: "1",
    title: "National Hackathon Winner",
    description: "Led a team to victory at a national-level hackathon with 500+ participants, developing an innovative solution for sustainable urban transportation.",
    category: "hackathon",
    date_text: "2024",
    icon: "trophy",
  },
  {
    id: "2",
    title: "Technical Club President",
    description: "Serving as the President of the university's premier technical club, organizing workshops, coding competitions, and industry connect events.",
    category: "leadership",
    date_text: "2023 - Present",
    icon: "users",
  },
  {
    id: "3",
    title: "Research Paper Publication",
    description: "Published a research paper on machine learning applications in healthcare diagnostics at an IEEE international conference.",
    category: "academic",
    date_text: "2024",
    icon: "award",
  },
  {
    id: "4",
    title: "Open Source Contributor",
    description: "Active contributor to major open-source projects with 50+ merged pull requests, helping improve developer tools and libraries.",
    category: "open-source",
    date_text: "Ongoing",
    icon: "rocket",
  },
  {
    id: "5",
    title: "Competitive Programming",
    description: "Achieved Expert rating on Codeforces and solved 1000+ problems across various competitive programming platforms.",
    category: "competition",
    date_text: "2022 - Present",
    icon: "trophy",
  },
  {
    id: "6",
    title: "Tech Workshop Speaker",
    description: "Conducted workshops on web development and machine learning fundamentals for 200+ students across multiple colleges.",
    category: "workshop",
    date_text: "2023 - 2024",
    icon: "book",
  },
];

const iconMap: Record<string, LucideIcon> = {
  trophy: Trophy,
  award: Award,
  users: Users,
  calendar: Calendar,
  rocket: Rocket,
  book: BookOpen,
};

const categoryColors: Record<string, string> = {
  hackathon: "from-yellow-500/20 to-orange-500/20 border-yellow-500/30",
  leadership: "from-blue-500/20 to-cyan-500/20 border-blue-500/30",
  academic: "from-green-500/20 to-emerald-500/20 border-green-500/30",
  "open-source": "from-purple-500/20 to-pink-500/20 border-purple-500/30",
  competition: "from-red-500/20 to-rose-500/20 border-red-500/30",
  workshop: "from-indigo-500/20 to-violet-500/20 border-indigo-500/30",
};

const ActivityCard = ({ activity, index }: { activity: Activity; index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const Icon = iconMap[activity.icon] || Trophy;
  const colorClass = categoryColors[activity.category] || categoryColors.hackathon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="relative"
    >
      {/* Timeline connector */}
      <div className="absolute left-8 top-16 bottom-0 w-px bg-gradient-to-b from-primary/50 to-transparent hidden md:block" />

      <div className={`glass rounded-2xl p-6 hover-lift border ${colorClass.split(' ')[2]} bg-gradient-to-br ${colorClass.split(' ').slice(0, 2).join(' ')}`}>
        <div className="flex items-start gap-4">
          {/* Icon */}
          <div className="flex-shrink-0 p-3 rounded-xl bg-gradient-to-br from-primary/20 to-accent/10 border border-primary/20">
            <Icon className="w-6 h-6 text-primary" />
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <h3 className="text-lg font-semibold">{activity.title}</h3>
              {activity.date_text && (
                <span className="px-2 py-1 text-xs font-medium rounded-full bg-primary/10 text-primary">
                  {activity.date_text}
                </span>
              )}
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {activity.description}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export const ActivitiesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  // Using default activities for now - can be replaced with database fetch
  const activities = defaultActivities;

  return (
    <section id="activities" className="py-32 relative overflow-hidden bg-gradient-to-b from-background via-card/30 to-background">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/3 right-0 w-96 h-96 bg-accent/10 rounded-full blur-[150px]" />
        <div className="absolute bottom-1/3 left-0 w-96 h-96 bg-primary/10 rounded-full blur-[150px]" />
      </div>

      <div ref={ref} className="section-container relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Achievements & <span className="gradient-text">Activities</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Highlights from my journey — hackathons, leadership, competitions, and more
          </p>
        </motion.div>

        {/* Activities grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {activities.map((activity, index) => (
            <ActivityCard key={activity.id} activity={activity} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};
