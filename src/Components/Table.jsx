import './Table.css'
const table = ({data})=> {
  return (
    <table>
        <tbody>
            <tr>
                <th>#</th>
                <th>Name</th>
                <th>Username</th>
                <th>Email</th>
                <th>Gender</th>
            </tr>
            {
                data.map((user)=>{
                return <tr>
                        <th>{user.id}</th>
                        <th>{user.first_name}</th>
                        <th>{user.last_name}</th>
                        <th>{user.email}</th>
                        <th>{user.gender}</th>
                    </tr>  
                })
            }
        </tbody>
    </table>
  );
}

export default table;