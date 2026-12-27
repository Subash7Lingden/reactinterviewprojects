import { useRef, useState } from "react";
import './fileuploadandpreview.css';


function FileUpload() {

    const [file, setFile] = useState(null);
    const uploadReference = useRef(null);
    const progresReference = useRef();
    const statusRefernce = useRef();
    const loadReference = useRef();
    

    function handleUploadFile() {
        const file = uploadReference.current.files[0];
        console.log(file);
        setFile(URL.createObjectURL(file));
        let formData = new FormData();
        formData.append('image', file);
        let xhr = new XMLHttpRequest();
        xhr.upload.addEventListener('progress', handleProgress, false);
        xhr.addEventListener('load', handleSuccess, false);
        xhr.addEventListener('error', handleError, false);
        xhr.addEventListener('abort', handleAbort, false);

        xhr.open('POST', 'https://v2.convertapi.com/upload');
        xhr.send(formData)   
    }

    function handleProgress(event) {
        loadReference.current.innerHTML = `uploaded ${event.loaded} bytes of ${event.total}`;
        const percentage = (event.loaded/event.total) * 100;
        progresReference.current.value = Math.round(percentage);
        statusRefernce.current.innerHTML = `${Math.round(percentage)} % uploaded...`
    }

    function handleSuccess(event) {
        statusRefernce.current.innerHTML = event.target.responseText;
        progresReference.current.value = 0; // becuase it is already success
    }

    function handleError() {
        statusRefernce.current.textContent = `Upload failed! please try agian... `
    }

    function handleAbort() {
       statusRefernce.current.textContent = `Upload aborted! please try agian` 
    }

    return (
        <div className="file-upload-container">
            <h1>File Upload</h1>
            <input 
            onChange={handleUploadFile}
             type="file"
             name="file"
             ref={uploadReference} 
             />
             <label>
                File Progress: <progress ref={progresReference}  value={'0'} max={'100'}/>
             </label>
             <p className="status" ref={statusRefernce}></p>
             <p className="load" ref={loadReference}></p>
             <img src={file} alt="File-upload" style={{width: '100px', height: '100px'}}/>

        </div>
    )
}
export default FileUpload;