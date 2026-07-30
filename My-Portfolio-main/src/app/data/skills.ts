import {
  FaCloud,
  FaCode,
  FaCodeBranch,
  FaCogs,
  FaCube,
  FaDatabase,
  FaJava,
  FaLayerGroup,
  FaMobileAlt,
  FaNetworkWired,
  FaReact,
  FaRocket,
  FaServer,
  FaSitemap,
  FaVial,
} from 'react-icons/fa'
import {
  SiAzuredevops,
  SiCsharp,
  SiDotnet,
  SiJavascript,
  SiMicrosoftsqlserver,
  SiNextdotjs,
  SiVisualstudiocode,
  SiVisualstudio,
  SiXamarin,
} from 'react-icons/si'
import { IconType } from 'react-icons'

export interface Skill {
  name: string
  icon: IconType
  level: string
  category: string
}

export const skills: Skill[] = [
  { name: 'ASP.NET Core', icon: SiDotnet, level: 'Advanced', category: 'backend' },
  { name: 'REST API', icon: FaNetworkWired, level: 'Advanced', category: 'backend' },
  { name: 'MS SQL Server', icon: SiMicrosoftsqlserver, level: 'Advanced', category: 'database' },
  { name: 'OData', icon: FaServer, level: 'Intermediate', category: 'backend' },
  { name: 'Microservices', icon: FaLayerGroup, level: 'Advanced', category: 'backend' },
  { name: 'React JS', icon: FaReact, level: 'Advanced', category: 'frontend' },
  { name: 'C#', icon: SiCsharp, level: 'Advanced', category: 'backend' },
  { name: 'Java', icon: FaJava, level: 'Intermediate', category: 'backend' },
  { name: 'React JS', icon: FaReact, level: 'Advanced', category: 'frontend' },
  { name: 'JavaScript', icon: SiJavascript, level: 'Advanced', category: 'frontend' },
  { name: 'Next JS', icon: SiNextdotjs, level: 'Advanced', category: 'frontend' },
  { name: 'NUnit Testing', icon: FaVial, level: 'Intermediate', category: 'testing' },
  { name: 'EF Core', icon: FaDatabase, level: 'Advanced', category: 'backend' },
  { name: 'MVC', icon: FaSitemap, level: 'Advanced', category: 'backend' },
  { name: 'Azure DevOps', icon: SiAzuredevops, level: 'Advanced', category: 'devops' },
  { name: 'Cosmos', icon: FaCloud, level: 'Intermediate', category: 'database' },
  { name: 'Visual Studio', icon: SiVisualstudio, level: 'Advanced', category: 'devops' },
  { name: 'VS Code', icon: SiVisualstudiocode, level: 'Advanced', category: 'devops' },
  { name: '.NET MAUI', icon: FaMobileAlt, level: 'Intermediate', category: 'mobile' },
  { name: 'Xamarin', icon: SiXamarin, level: 'Intermediate', category: 'mobile' },
  { name: 'MVVM', icon: FaCodeBranch, level: 'Advanced', category: 'architecture' },
  { name: 'CI/CD Pipeline', icon: FaRocket, level: 'Advanced', category: 'devops' },
]