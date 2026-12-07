interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const me: CohortMember = {
  name: "Fardosa",
  location: "Hagadera, Dadaab, Kenya",
  goals: [
    "build and deploy a full-stack web app",
    "get comfortable with TypeScript",
    "get a job as a software engineer",
  ],
  githubUrl: "https://github.com/Fardowsa2003",
};

function introduce(member: CohortMember): string {
  return `Hi, I'm ${member.name} from ${member.location}, and I'm here to ${member.goals[0]}.`;
}

console.log(introduce(me));