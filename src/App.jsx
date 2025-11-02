import { Container } from '@mui/material'
import Grid from '@mui/material/Grid'
import Testimonio from './components/Testimonio.jsx' 

export default function App() {
  const testimonials = [
    {
      id: 1,
      name: 'Ada Lovelace',
      role: 'Programadora',
      country: 'UK',
      imageUrl: '/ada.jpg',
      message: 'React me ayudó aprobar DAD'
    },
    {
      id: 2,
      name: 'Alan Turing',
      role: 'Investigador',
      country: 'UK',
      imageUrl: '/alan.jpg',
      message: 'No se, me gusta jugar al futbol'
    },
    {
      id: 3,
      name: 'Grace Hopper',
      role: 'Científica',
      country: 'USA',
      imageUrl: '/grace.jpg',
      message: 'Apruebame'
    },
    {
      id: 4,
      name: 'Linus Torvalds',
      role: 'Ingeniero',
      country: 'Finlandia',
      imageUrl: '/linus.jpg',
      message: 'Chi'
    }
  ]
  return (
    <Container sx={{ py: 4 }}>
      <Grid container spacing={2}>
        {testimonials.map(t => (
          <Grid item xs={12} sm={6} md={4} key={t.id}>
            <Testimonio {...t} />
          </Grid>
        ))}
      </Grid>
    </Container>
  )
}
