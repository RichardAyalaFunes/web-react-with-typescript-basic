import type { Name } from './Person.types'

type PersonListProps = {
    names: Name[]
}

function PersonList(props: PersonListProps) {
    return (
        <div>
            <h2>List of people:</h2>
            {props.names.map(item => (
                <h4>{item.first} {item.last}</h4>
            ))}
        </div>
    );
}

export { PersonList, type PersonListProps };