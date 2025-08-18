import { Metadata } from "next"

import LoginTemplate from "@modules/account/templates/login-template"

export const metadata: Metadata = {
  title: 'Secret Green',
  description: 'Secret Green — quality products, fairly priced.',
}

export default function Login() {
  return <LoginTemplate />
}
