
function Student(props){
    return(
        <div className="student">

            <p>
                <strong>name</strong>
                {props.name}
            </p>

            <p>
            <strong>age</strong>
                {props.age}
            </p>
            
            <p>
            <strong>course</strong>
                {props.course}
            </p>
            
            <p>
            <strong>city</strong>
                {props.city}
            </p>
        </div>
    )
}

export default Student;