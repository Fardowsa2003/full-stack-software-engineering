interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const me: CohortMember = {
  name: "Fardowsa Ali Hassan",
  location: "Hagadera, Dadaab, Kenya",
  goals: ["Build a real web app", "Get my first developer job"],
  githubUrl: "https://github.com/Fardowsa2003",
};

function introduce(member: CohortMember): string {
  const goalList = member.goals.join(" and ");
  return `I'm ${member.name} from ${member.location}. I want to ${goalList}.`;
}

console.log(introduce(me));