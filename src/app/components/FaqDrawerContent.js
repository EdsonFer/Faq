'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Drawer, Typography, Box } from '@mui/material';
import { parseFaqText } from '../lib/parseFaqText';

export default function FaqDrawerContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const drawer = searchParams.get('drawer');

  const [content, setContent] = useState('');

  const handleBack = () => {
    const params = new URLSearchParams(searchParams);
    params.set('drawer', 'list');
    router.push(`/?${params.toString()}`);
  };

  const handleClose = () => {
    const params = new URLSearchParams(searchParams);
    params.delete('drawer');
    router.push(`/?${params.toString()}`);
  };

  useEffect(() => {
    if (!drawer || drawer === 'list') return;

    import(`../faq/data/${drawer}.js`)
      .then((mod) => {
        setContent(mod.default);
      })
      .catch(() => {
        setContent('## Conteúdo não encontrado');
      });
  }, [drawer]);

  if (!drawer || drawer === 'list') return null;

  return (
    <Drawer
      anchor="right"
      open={true}
      onClose={handleClose}
      slotProps={{
        paper: {
          sx: {
            width: 708,
            height: 900,
            padding: 2,
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
          },
        },
      }}
    >
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 2,
        }}
      >
        <Typography variant="h6">{drawer.replace(/-/g, ' ')}</Typography>
      </Box>

      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          height: '100%',
          overflow: 'auto',
          gap: 2,
        }}
      >
        <Box>{parseFaqText(content)}</Box>

        <Box sx={{ mt: 'auto', py: 2 }}>
          <Typography
            onClick={handleBack}
            variant="body2"
            sx={{
              cursor: 'pointer',
              color: 'gray',
              '&:hover': { textDecoration: 'underline' },
            }}
          >
            ← Voltar aos tópicos
          </Typography>
        </Box>
      </Box>
    </Drawer>
  );
}
