import type { Meta, StoryObj } from '@storybook/react-vite'

import {
  Button,
  Card,
  Eyebrow,
  Field,
  Heading,
  Input,
  Link,
  Tag,
  Text
} from '../../../packages/react/src'

const ArrowUpRight = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    aria-hidden="true"
  >
    <path d="M7 17 17 7M7 7h10v10" />
  </svg>
)

const meta: Meta = {
  title: 'Examples/Portfolio',
  parameters: { layout: 'fullscreen' },
  // Pinned to the portfolio's axes: paper theme, brutal style, olive accent.
  globals: { theme: 'paper-light', style: 'brutal', accent: 'olive' }
}

export default meta

export const Hero: StoryObj = {
  render: () => (
    <div
      style={{
        minHeight: '100vh',
        padding: '96px 72px',
        background: 'var(--color-background)',
        display: 'grid',
        gap: 56,
        alignContent: 'start'
      }}
    >
      <section style={{ display: 'grid', gap: 24, maxWidth: 620 }}>
        <Eyebrow marker>Desenvolvedor de software</Eyebrow>
        <Heading as="h1" style={{ fontSize: '3.7rem', lineHeight: 1.05 }}>
          Boas ideias merecem <span style={{ color: 'var(--color-primary)' }}>bom código.</span>
        </Heading>
        <Text
          style={{ fontSize: '1.125rem', lineHeight: 1.65, color: 'var(--color-muted-foreground)' }}
        >
          Transformo desafios em <Link href="#">experiências digitais</Link> — com atenção ao
          design, à arquitetura e aos detalhes que fazem a diferença.
        </Text>
        <div style={{ display: 'flex', gap: 16 }}>
          <Button endContent={<ArrowUpRight />}>Explore os projetos</Button>
          <Button variant="outline" endContent={<ArrowUpRight />}>
            Vamos conversar
          </Button>
        </div>
      </section>

      <section
        style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 16 }}
      >
        {[
          [
            '01 / Apps desktop',
            'Licht Launcher',
            'Launcher de Minecraft com mod loaders e modpacks.',
            ['Tauri', 'Rust', 'React']
          ],
          [
            '02 / Aplicações web',
            'Softness',
            'E-commerce de streetwear com checkout em Stripe.',
            ['Next.js', 'Stripe']
          ],
          [
            '03 / Design system',
            'Polaris Kit',
            'Biblioteca de UI com estilos e accents trocáveis.',
            ['React', 'Turborepo']
          ]
        ].map(([eyebrow, title, copy, tags]) => (
          <Card key={title as string} interactive asChild>
            <a href="#">
              <div style={{ display: 'grid', gap: 12 }}>
                <Eyebrow>{eyebrow}</Eyebrow>
                <Heading as="h3">{title}</Heading>
                <Text size="sm" style={{ color: 'var(--color-muted-foreground)' }}>
                  {copy}
                </Text>
                <div style={{ display: 'flex', gap: 8 }}>
                  {(tags as string[]).map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </div>
              </div>
            </a>
          </Card>
        ))}
      </section>

      <section style={{ display: 'grid', gap: 20, maxWidth: 420 }}>
        <Eyebrow>Contato</Eyebrow>
        <Field label="Email" hint="Respondo em até dois dias.">
          <Input type="email" placeholder="voce@exemplo.com" />
        </Field>
      </section>
    </div>
  )
}
