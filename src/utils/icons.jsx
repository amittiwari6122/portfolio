import { FaJava } from 'react-icons/fa'
import {
  SiJavascript, SiReact, SiNodedotjs, SiExpress, SiMysql, SiPostgresql,
  SiMongodb, SiHtml5, SiCss, SiGit, SiGithub, SiPython, SiC, SiCplusplus, SiFlask,
  SiSocketdotio, SiNetlify, SiRender, SiAndroidstudio, SiOpencv, SiVite, SiVirustotal,
  SiJsonwebtokens,
} from 'react-icons/si'
import { VscVscode } from 'react-icons/vsc'
import { TbApi, TbSql, TbSparkles } from 'react-icons/tb'

const MAP = {
  java: FaJava,
  javascript: SiJavascript,
  react: SiReact,
  node: SiNodedotjs,
  express: SiExpress,
  mysql: SiMysql,
  postgres: SiPostgresql,
  mongodb: SiMongodb,
  html: SiHtml5,
  css: SiCss,
  git: SiGit,
  github: SiGithub,
  vscode: VscVscode,
  rest: TbApi,
  sql: TbSql,
  python: SiPython,
  c: SiC,
  cpp: SiCplusplus,
  flask: SiFlask,
  socketio: SiSocketdotio,
  netlify: SiNetlify,
  render: SiRender,
  androidstudio: SiAndroidstudio,
  opencv: SiOpencv,
  vite: SiVite,
  virustotal: SiVirustotal,
  jwt: SiJsonwebtokens,
  ai: TbSparkles,
}

export function TechIcon({ name, ...props }) {
  const Icon = MAP[name] || TbApi
  return <Icon aria-hidden="true" focusable="false" {...props} />
}
