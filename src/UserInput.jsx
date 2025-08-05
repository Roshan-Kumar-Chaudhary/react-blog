const UserInput=(props)=>{

    return(
        <div>
            <h1>Forware Ref</h1>
            <input type="text" ref={props.ref} />
        </div>
    )

}

export default UserInput;