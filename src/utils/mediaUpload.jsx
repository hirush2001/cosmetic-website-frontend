import { createClient } from "@supabase/supabase-js"

    const Surl = "https://bupiyowktczzazbmuwuy.supabase.co"
    const Skey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJ1cGl5b3drdGN6emF6Ym11d3V5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDY3MTc4ODMsImV4cCI6MjA2MjI5Mzg4M30.R6xH8EC1DYVen78JSCZieP4iRKfurvEo1bliB2avKlM"
    
    export const supabase = createClient(Surl,Skey)



    export default function mediaUpload(file){

    const mediaUploadPromise = new Promise(
        (resolve, reject)=>{

            if(file == null){
                reject("No file selected")
                return
            }

            const timestamp = new Date().getTime()
            const newName = timestamp+file.name

            supabase.storage.from("images").upload(newName, file, {
                upsert:false,
                cacheControl:"3600"
            }).then(()=>{
                const publicUrl = supabase.storage.from("images").getPublicUrl(newName).data.publicUrl
                resolve(publicUrl)
            }).catch(
                ()=>{
                    reject("Error occured in supabase connection")
                }
            )
        }
    )

    return mediaUploadPromise

}
 

    
   
    

    
