import { useMutation, useQueryClient } from '@tanstack/react-query';
import React, { useState } from 'react'
import { updateData} from './mutate';

interface User{
    id: string,
    city: string
}

const MutateData = () => {
    let [user, setUSer]=useState<User>({id:'' , city:''});
    const queryClient= useQueryClient()

    const mutation = useMutation({
        mutationKey:['Post-Data'],
        mutationFn: updateData,
           onSuccess: (data) => {
        // Handle success - you might want to clear the form or show a success message
        queryClient.refetchQueries({
          queryKey:['Get-Data']
        })
        setUSer({id:'',city:''})
        console.log('Data added successfully', data);
    },
    })

    function change(e:any){
        e.preventDefault();
        setUSer({...user, [e.target.name]:e.target.value })
    }

    function handleSubmit(e: React.FormEvent){
      console.log('handle submit is running');
      
        e.preventDefault();
        mutation.mutate(user)
    }
  return (
    <form onSubmit={handleSubmit}>
      <label>ID:</label>
      <input type='number' name='id' value={user.id} onChange={change}/>
      <br/>
      <label>City:</label>
      <input type='text' name='city' value={user.city} onChange={change}/>
      <br/>
      <button>Add</button>
    </form>
  )
}

export default MutateData;
