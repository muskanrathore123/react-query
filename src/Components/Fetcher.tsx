import { fetchData } from './fetch';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { deleteData } from './deleteData';

interface Post {
  id: number;
  name: string;
  city: string;
}



function Fetcher() {
   const {data, error, isLoading}= useQuery<Post[]>({queryKey:['Get-Data'], queryFn:fetchData} )
   const queryClient = useQueryClient();

   const deleteMutation = useMutation({
    mutationKey: ['delete-data'],
    mutationFn: deleteData,
    onSuccess:()=>{
         queryClient.refetchQueries({
          queryKey:['Get-Data']
        })
    }
   })   

   
   function handleDelete(id:number){
        deleteMutation.mutate(id)
   }
   
  return (
    <>
      {isLoading && <p>Loading...</p>}
      {error && <p>{error.message}</p>}

      {data && data.length>0 &&(
        <div>
            {
                data.map((val:Post)=>{
                    return(
                        
                        <div key={val.id}>
                           <p>{`ID: ${val.id}`}</p> 
                           <p>{`city: ${val.city}`}</p> 
                           <button onClick={()=>handleDelete(val.id)}>Delete</button>
                        </div>
                    )
                })
            }
        </div>
      )
      }
    </>
  )
}

export default Fetcher
