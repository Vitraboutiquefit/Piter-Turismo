# Guia de SEO - Piter Turismo

## Otimizações Implementadas

### 1. Meta Tags Completas (index.html)

**Title Otimizado:**
- Inclui palavras-chave principais: "Agência de Viagens", "Excursões", "Pernambuco", "Fortaleza", "Bahia", "Maceió"
- Menos de 60 caracteres para não ser cortado nos resultados do Google

**Meta Description:**
- Descrição detalhada com palavras-chave relevantes
- Entre 150-160 caracteres
- Call-to-action implícito

**Keywords:**
- Palavras-chave estratégicas para buscas locais e regionais
- Foco em: turismo, excursões, destinos do Nordeste, São Lourenço da Mata

**Robots:**
- Configurado para indexação completa
- Permite preview de imagens e vídeos

**Canonical URL:**
- Define URL principal do site para evitar conteúdo duplicado

**Meta Geográficas:**
- Região: BR-PE (Pernambuco)
- Cidade: São Lourenço da Mata
- Coordenadas geográficas

### 2. Open Graph (Facebook/WhatsApp)

- `og:locale`: pt_BR
- `og:type`: website
- `og:title`, `og:description`, `og:url`
- `og:image` com dimensões (1200x630)
- `og:image:alt` para acessibilidade

### 3. Twitter Cards

- Card tipo "summary_large_image"
- Title, description e image otimizados
- Alt text para imagem

### 4. Dados Estruturados (Schema.org / JSON-LD)

**TravelAgency Schema:**
```json
{
  "@type": "TravelAgency",
  "name": "Piter Turismo",
  "description": "...",
  "address": { ... },
  "geo": { ... },
  "telephone": "+55-81-99730-4469",
  "email": "...",
  "areaServed": [PE, BA, CE, AL],
  "priceRange": "$$",
  "openingHours": "Mon-Sat 08:00-18:00"
}
```

**Product Schema (Excursão Fortaleza):**
```json
{
  "@type": "Product",
  "name": "Excursão para Fortaleza",
  "offers": {
    "price": "850.00",
    "priceCurrency": "BRL",
    "availability": "InStock"
  }
}
```

### 5. Acessibilidade (ARIA)

- `role="banner"` no Hero
- `role="navigation"` no Header
- `role="contentinfo"` no Footer
- `aria-label` em botões e links
- `aria-labelledby` conectando sections com seus títulos
- `aria-hidden="true"` em ícones decorativos

### 6. Imagens Otimizadas

**Alt Texts Descritivos:**
- ✅ "Paisagem paradisíaca de praia no Nordeste brasileiro"
- ✅ "Pessoas viajando de avião rumo a destinos paradisíacos"
- ✅ "Paisagem turística de Bahia - Destino turístico no Nordeste"
- ❌ Antes: "Background", "Viagem de avião"

**Loading Strategy:**
- `loading="eager"` para imagens acima da dobra (hero, header)
- `loading="lazy"` para imagens abaixo da dobra
- `preload` para fontes

### 7. Vídeo Otimizado

- `preload="metadata"` para economizar banda
- `aria-label` descritivo
- Fallback text para navegadores sem suporte

### 8. Arquivos SEO Essenciais

**robots.txt:**
```
User-agent: *
Allow: /
Sitemap: https://piterturismo.com.br/sitemap.xml
```

**sitemap.xml:**
- URLs principais do site
- Frequência de atualização
- Prioridade de cada página
- Data de última modificação

### 9. Estrutura Semântica HTML5

- `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`
- Hierarquia correta de headings (H1 → H2 → H3)
- IDs únicos para navegação
- Links com `rel="noopener noreferrer"` para segurança

## Próximos Passos para Melhorar o SEO

### 1. Google Search Console
- Cadastre o site em https://search.google.com/search-console
- Envie o sitemap.xml
- Monitore erros de indexação
- Acompanhe palavras-chave que trazem tráfego

### 2. Google My Business
- Crie um perfil no Google Meu Negócio
- Adicione fotos, horário de funcionamento, localização
- Incentive avaliações de clientes

### 3. Performance
- Comprimir imagens (use WebP quando possível)
- Implementar cache
- Usar CDN para assets estáticos
- Minificar CSS e JS (já feito no build)

### 4. Conteúdo
- Adicionar blog com artigos sobre destinos
- Criar páginas específicas para cada destino
- Incluir depoimentos de clientes
- Adicionar FAQ expandido

### 5. Links e Backlinks
- Parcerias com hotéis e pousadas
- Guest posts em blogs de turismo
- Cadastro em diretórios de turismo
- Presença em redes sociais

### 6. Local SEO
- Cadastrar em diretórios locais
- Citar endereço completo no rodapé
- Usar palavras-chave locais ("São Lourenço da Mata", "Pernambuco")
- Criar páginas para cidades específicas

### 7. Analytics
- Implementar Google Analytics 4
- Configurar metas de conversão
- Monitorar comportamento dos usuários
- Testar diferentes CTAs

## Como Testar o SEO

### Ferramentas Recomendadas:

1. **Google PageSpeed Insights**
   - https://pagespeed.web.dev/
   - Teste de performance e SEO

2. **Google Rich Results Test**
   - https://search.google.com/test/rich-results
   - Valida dados estruturados (Schema.org)

3. **Facebook Sharing Debugger**
   - https://developers.facebook.com/tools/debug/
   - Testa Open Graph tags

4. **Twitter Card Validator**
   - https://cards-dev.twitter.com/validator
   - Valida Twitter Cards

5. **Schema Markup Validator**
   - https://validator.schema.org/
   - Valida JSON-LD

## Checklist de SEO

- [x] Title tag otimizado
- [x] Meta description relevante
- [x] Keywords estratégicas
- [x] Open Graph completo
- [x] Twitter Cards
- [x] Schema.org (JSON-LD)
- [x] robots.txt
- [x] sitemap.xml
- [x] Alt texts descritivos
- [x] Heading hierarchy (H1, H2, H3)
- [x] URLs semânticas
- [x] ARIA labels
- [x] Loading strategy
- [x] Canonical URL
- [ ] Google Search Console
- [ ] Google My Business
- [ ] Google Analytics
- [ ] SSL/HTTPS (quando publicar)
- [ ] Mobile responsiveness (já implementado)
- [ ] Site speed optimization

## Palavras-chave Principais

**Primárias:**
- agência de turismo
- excursões Fortaleza
- pacotes turísticos Nordeste
- Piter Turismo

**Secundárias:**
- viagens Bahia
- turismo Pernambuco
- excursões Maceió
- agência de viagens São Lourenço da Mata
- turismo familiar
- viagens em grupo

**Long-tail:**
- "excursões para Fortaleza saindo de Pernambuco"
- "pacotes de viagem para o Nordeste"
- "agência de turismo em São Lourenço da Mata"
- "viagens de ônibus para Fortaleza"

## Monitoramento

Depois de publicar o site, monitore:
- Posição nas buscas do Google
- Tráfego orgânico
- Taxa de conversão (cliques no WhatsApp)
- Tempo de permanência
- Taxa de rejeição
- Páginas mais visitadas

---

**Nota:** Este site agora está otimizado para SEO básico. Para resultados máximos, implemente os próximos passos e monitore constantemente os resultados.
