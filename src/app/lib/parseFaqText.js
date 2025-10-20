import React from 'react';
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Link,
  Box,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

export function parseFaqText(text) {
  const sections = text
    .split(/^##\s+/gm)
    .map((s) => s.trim())
    .filter(Boolean);

  return (
    <>
      {sections.map((section, i) => {
        const [title, ...body] = section.split('\n');
        const bodyText = body.join('\n');

        return (
          <Accordion key={i} defaultExpanded={i === 0}>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography variant="subtitle1">{title}</Typography>
            </AccordionSummary>
            <AccordionDetails>{renderSection(bodyText)}</AccordionDetails>
          </Accordion>
        );
      })}
    </>
  );
}

function renderSection(text) {
  const lines = text.split('\n');

  const isNumberedList = lines.every((line) => /^\d+\.\s/.test(line.trim()));

  if (isNumberedList) return renderList(lines);

  return renderParagraphs(lines);
}

function renderList(lines) {
  return (
    <ol style={{ paddingLeft: 20 }}>
      {lines.map((line, i) => {
        const clean = line.trim();
        if (!clean) return <Box key={i} sx={{ height: 16 }} />;
        return (
          <li key={i}>
            <Typography>
              {formatInline(clean.replace(/^\d+\.\s/, ''))}
            </Typography>
          </li>
        );
      })}
    </ol>
  );
}

function renderParagraphs(lines) {
  return lines.map((line, i) => {
    const clean = line.trim();
    if (!clean) return <Box key={i} sx={{ height: 16 }} />;
    return <Typography key={i}>{formatInline(clean)}</Typography>;
  });
}

function formatInline(text) {
  const parts = text.split(/(\*\*.*?\*\*|\[.*?\]\(.*?\))/g);

  return parts.map((part, j) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={j}>{part.slice(2, -2)}</strong>;
    }

    if (part.startsWith('[') && part.includes('](') && part.endsWith(')')) {
      const label = part.slice(1, part.indexOf(']'));
      const href = part.slice(part.indexOf('(') + 1, -1);
      return (
        <Link
          key={j}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          underline="hover"
        >
          {label}
        </Link>
      );
    }

    return <span key={j}>{part}</span>;
  });
}
