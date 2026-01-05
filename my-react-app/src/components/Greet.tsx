type GreetProps = {
    name: string;
    messageCount?: number;
    isLoggedIn: boolean;
}

function Greet(props: GreetProps) { // Version using `props`
// function Greet({name, messageCount, isLoggedIn}: GreetProps)
    const { messageCount = 0 } = props;

    return (
        <div>
            <h1>Hello World, {props.name}!</h1>
            {props.isLoggedIn ? <p>Welcome {props.name}!</p> : <p>Welcome Guest!</p>}
            <p>You have {messageCount} messages.</p>
        </div>
    )
}

export default Greet;