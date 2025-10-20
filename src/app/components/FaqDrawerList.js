'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Typography,
  Box,
} from '@mui/material';

const faqTopics = [
  'como-funciona',
  'conceitos-cad',
  'acompanhamento-inscricao',
];

export default function FaqDrawerList() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const drawer = searchParams.get('drawer');

  const handleOpenTopic = (key) => {
    const params = new URLSearchParams(searchParams);
    params.set('drawer', key);
    router.push(`/?${params.toString()}`);
  };

  const handleClose = () => {
    const params = new URLSearchParams(searchParams);
    params.delete('drawer');
    router.push(`/?${params.toString()}`);
  };

  return (
    <Drawer
      anchor="right"
      open={drawer === 'list'}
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
        <Typography variant="h6">FAQ</Typography>
      </Box>

      <Box sx={{ overflow: 'auto', flex: 1 }}>
        <List>
          {faqTopics.map((key) => (
            <ListItem key={key} disablePadding>
              <ListItemButton onClick={() => handleOpenTopic(key)}>
                <ListItemText primary={key.replace(/-/g, ' ')} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Box>
    </Drawer>
  );
}
