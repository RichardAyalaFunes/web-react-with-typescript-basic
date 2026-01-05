import type { PersonProps } from './Person.types'

function Person(props: PersonProps) {
    return (
        <div>
            <h2>{props.name.first} {props.name.last}</h2>
        </div>
    )
}

export { Person, type PersonProps };