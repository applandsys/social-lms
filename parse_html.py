import re
import os

with open(r'C:\lms\design\marketplace.html', 'r', encoding='utf-8') as f:
    content = f.read()

style_match = re.search(r'<style>(.*?)</style>', content, re.DOTALL)
css_content = style_match.group(1) if style_match else ''

body_match = re.search(r'<body[^>]*>(.*?)</body>', content, re.DOTALL)
html_content = body_match.group(1) if body_match else ''

# React conversions
html_content = html_content.replace('class=', 'className=')
html_content = html_content.replace('for=', 'htmlFor=')
html_content = html_content.replace('stroke-width=', 'strokeWidth=')
html_content = html_content.replace('stroke-linecap=', 'strokeLinecap=')
html_content = html_content.replace('stroke-linejoin=', 'strokeLinejoin=')
html_content = html_content.replace('onclick=', 'onClick=')

# Self-closing tags (simple heuristic)
for tag in ['img', 'input', 'br', 'hr']:
    # naive replacement: <tag ... > to <tag ... /> if not already />
    html_content = re.sub(rf'<{tag}([^>]*?)(?<!/)>', rf'<{tag}\1 />', html_content)

# Convert inline styles (heuristic for simple ones)
# This won't cover complex inline styles, but let's hope there are none or we fix them manually
def style_replacer(match):
    style_str = match.group(1)
    # basic conversion "width: 100px; height: 10px;" -> width: "100px", height: "10px"
    parts = style_str.split(';')
    styles = []
    for part in parts:
        if ':' in part:
            k, v = part.split(':', 1)
            k = k.strip()
            # to camelCase
            k = re.sub(r'-([a-z])', lambda m: m.group(1).upper(), k)
            v = v.strip().replace("'", "\\'")
            styles.append(f"{k}: '{v}'")
    return "style={{" + ", ".join(styles) + "}}"

html_content = re.sub(r'style="([^"]*)"', style_replacer, html_content)

# create the react component
react_component = f"""\"use client\";
import React from 'react';
import './marketplace.css';

export default function MarketplacePage() {{
  return (
    <>
      {{/* Injecting parsed body */}}
      <div dangerouslySetInnerHTML={{{{__html: `
{body_match.group(1) if body_match else ''}
      `}}}} />
    </>
  );
}}
"""

# Wait, dangerouslySetInnerHTML is a lot safer than fixing all JSX manually, since there could be unmatched tags, comments, etc!
# Let's just do dangerouslySetInnerHTML so it renders perfectly without JSX syntax errors.

# BUT, the React App router might have layout issues or the styles might bleed. 
# The user wants "this page as per the attached design". 
# The simplest approach is indeed to use dangerouslySetInnerHTML with the raw HTML string, 
# and import the CSS. Let's do that!

html_content = body_match.group(1) if body_match else ''
escaped_html = html_content.replace('`', '\\`').replace('$', '\\$')

react_component = f"""\"use client\";
import React, {{ useEffect }} from 'react';
import './marketplace.css';

export default function MarketplacePage() {{
  useEffect(() => {{
    // Any necessary JS can go here if needed
  }}, []);

  return (
    <div className="marketplace-container" dangerouslySetInnerHTML={{{{ __html: `{escaped_html}` }}}} />
  );
}}
"""

out_dir = 'C:/lms/frontend/web/app/marketplace'
os.makedirs(out_dir, exist_ok=True)

with open(os.path.join(out_dir, 'marketplace.css'), 'w', encoding='utf-8') as f:
    f.write(css_content)

with open(os.path.join(out_dir, 'page.tsx'), 'w', encoding='utf-8') as f:
    f.write(react_component)

print('Success!')
