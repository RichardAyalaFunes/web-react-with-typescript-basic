import './App.css'
import Greet from './components/Greet'
import { Person, type PersonProps } from './components/Person'
import { PersonList, type PersonListProps } from './components/PersonList'
import { Status } from './components/Status'
import { Heading } from './components/Heading'
import { Oscar } from './components/Oscar'
import { Button } from './components/Button'
import { Input } from './components/Input'
import { Container } from './components/Container'
import { LoggedIn } from './components/state/LoggedIn'
import { User } from './components/state/User'
import { Counter } from './components/state/Counter'
import { ThemeProvider } from './components/context/ThemeContext'
import { Box } from './components/context/Box'
import { UserContextProvider } from './components/context/UserContext'
import { User as User2 } from './components/context/User2'
import { DomRef } from './components/ref/DomRef'
import { MutableRef } from './components/ref/MutableRef'

function App() {
  const personName: PersonProps = {
    name: {
      first: 'Richard',
      last: 'Ayala'
    }
  }

  const nameList: PersonListProps = {
    names: [
      {
        first: 'Bruce',
        last: 'Wayne'
      },
      {
        first: 'Clark',
        last: 'Kent'
      },
      {
        first: 'Princess',
        last: 'Diana'
      }
    ]
  }


  return (
    <>
      <Greet name="Richard" isLoggedIn={true} />
      <hr />

      <Person name={personName.name} />
      <hr />

      <PersonList names={nameList.names} />
      <hr />

      <Status status="success" />
      <hr />

      <Heading>Placeholder text</Heading>
      <hr />

      <Oscar>
        <Heading>Oscar goes to Leonardo DiCaprio!</Heading>
      </Oscar>
      <hr />

      <Button handleClick={
        (event, id) => {
          console.log('Button clicked', event, id);
        }
      } />
      <hr />

      <Input value="" />
      <hr />

      <Container styles={{border: '1px solid black', padding: '10px'}} />
      <hr />

      <LoggedIn />
      <hr />

      <User />
      <hr />

      <Counter />
      <hr />

      <ThemeProvider>
        <Box />
      </ThemeProvider>
      <hr />

      <UserContextProvider>
        <User2 />
      </UserContextProvider>
      <hr />

      <DomRef />
      <hr />

      <MutableRef />
      <hr />
    </>
  )
}

export default App
