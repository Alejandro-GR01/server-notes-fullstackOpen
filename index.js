const express = require('express')
const app = express()

//evitar la politica de cors o de mismo origen
const cors = require('cors')
app.use (cors())

//se us para poder a las propiedades body de la peticion http de post o creaion
app.use(express.json())

let notes = [
  {
    id: 1,
    content: "HTML is easy very eassy",
    important: true
  },
  {
    id: 2,
    content: "Browser can execute only JavaScript",
    important: false
  },
  {
    id: 3,
    content: "GET and POST are the most important methods of HTTP protocol",
    important: true
  }
]

const generateId = ()=> {
      // buscando el id mas grande de notes
    const maxId = notes.length > 0 ? Math.max(...notes.map(n => n.id)) : 0
    return maxId + 1
}

app.get ('/', (request, response) => {
    response.send('<h1>Hello World</h1>')
})

app.get('/api/notes', (request, response)=> {
    response.json(notes)
})

app.get('/api/notes/:id', (request, response)=> {
    const id =Number( request.params.id)
    // se busca el parametro de busca id y se convierte a number ya que en el json es un numero el id 
    const note = notes.find(note => note.id === id)
    if(note){
        response.json(note)
        // si no se encuentra se ponenun state 404 d not found
    } else {
        response.status(404).end()
    }

})



app.delete('/api/notes/:id', (request, response)=>{
    const id = Number(request.params.id)
    const haveNote = notes.some(note => note.id === id)
    // Si encuentra el id lo elimina s no dice estatus 404
    if(haveNote){
    notes = notes.filter(note => note.id !== id)
    response.status(204).end()
    }
    response.status(404).end() 

})


//recibir info para hacer el update de los datos del servidor
app.post('/api/notes', (request, response)=> {
  

    //el request.body gracias a expres.json() permite obtener los datos del body del serevidor
    const body = request.body

    if(!body.content){
        return response.status(400).json({
            error : 'content missing'
        })
    }
    
    const note = {
        content: body.content,
        important: Boolean(body.important) || false,
        id: generateId()
    }

    notes = notes.concat(note)
 
    response.json(note)
})



const PORT = 3001
app.listen(PORT, () => {

    console.log(`Server runing on port ${PORT}`)
})