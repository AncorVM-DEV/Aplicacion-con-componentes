
import { useState } from 'react'
import {
  Card, CardHeader, CardMedia, CardContent, CardActions,
  IconButton, Typography
} from '@mui/material'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder'
import FavoriteIcon from '@mui/icons-material/Favorite'

export default function Testimonio({ name, role, country, imageUrl, message, alt }) {
  const [liked, setLiked] = useState(false)

  return (
    <Card sx={{ height: '100%' }}>
      <CardHeader title={name} subheader={`${role} • ${country}`} />
      <CardMedia
        component="img"
        height="200"
        image={imageUrl}
        alt={alt || `Retrato de ${name}, ${role} de ${country}`}
      />
      <CardContent>
        <Typography variant="body2">{message}</Typography>
      </CardContent>
      <CardActions disableSpacing>
        <IconButton
          aria-label={liked ? 'Quitar me gusta' : 'Poner me gusta'}
          onClick={() => setLiked(v => !v)}
        >
          {liked ? <FavoriteIcon color="error" /> : <FavoriteBorderIcon />}
        </IconButton>
      </CardActions>
    </Card>
  )
}
