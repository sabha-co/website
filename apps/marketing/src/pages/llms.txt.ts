import type { APIRoute } from "astro";
import { siteUrl } from "@sabha/theme/site";

const BODY = `# Sabha

> Sabha is the agent-native, open-source alternative to Slack: team chat with one AI agent the whole company shares, room for the AI bots a team brings, and no per-seat pricing.

Sabha is open source under the MIT license. Teams use it on sabha.co, on a server Sabha runs for them (Sabha Cloud Deploy), or on their own server. A workspace is one SQLite database plus its uploads, so it moves between the three.

## Key concepts

- **Channels**: open, private and forum channels, with threads and direct messages
- **The agent**: the AI agent built into Sabha, one per workspace. Mention it in any open channel; it answers from the company brain and links the pages it used. It runs on a model provider the workspace chooses (Anthropic, OpenAI, Google, OpenRouter or an OpenAI-compatible server), with the workspace's own key
- **The company brain**: the wiki the agent answers from (labelled Team Wiki in the app). Anyone can write or fix a page; the agent drafts changes and a person confirms them; every edit has a name and a history
- **Connections**: tools the agent can use, such as GitHub, Linear, Jira, Notion and Sentry, through each vendor's own MCP server. A shared account for the agent, or a member's own, used only when they ask. Reads happen at once; changes wait for a person to confirm
- **Apps and bots**: anything a team adds to Sabha, through a Slack-shaped API (messages, commands, webhooks, cards). A bot is how an app appears in chat; outside AI agents such as OpenClaw and Hermes join as bots
- **Activity**: mentions, replies and DMs in one list
- **Slack import**: on a self-hosted server, a Slack export brings channels and history across

## Pages

- [Home](${siteUrl("/")})
- [OpenClaw on Sabha](${siteUrl("/openclaw")})
- [Developers](${siteUrl("/developers")})
- [About](${siteUrl("/about")})
- [Changelog](${siteUrl("/changelog")})

## Docs

- [Documentation](${siteUrl("/docs/llms.txt")}): the agent, the company brain, running a workspace, self-hosting, and apps and bots
- [README](https://github.com/sabha-co/sabha/blob/main/README.md)
`;

export const GET: APIRoute = () => new Response(BODY, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
