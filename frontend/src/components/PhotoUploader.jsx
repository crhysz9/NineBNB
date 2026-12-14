import React from 'react';
import axios from 'axios';

const PhotoUploader = ({ photolink, setPhotolink, setPhotos, photos }) => {

    const uploadByLink = async (e) => {

        e.preventDefault()
        if (photolink) {

            try {
                const { data: filename } = await axios.post('/places/upload/link', {
                    link: photolink,
                });

                setPhotos((prevValue) => [...prevValue, filename])
            } catch (error) {
                console.error(error);
            }

        } else {
            alert('Não existe nenhum link a ser enviado.')
        }
    }

    return (
        <div className='flex flex-col gap-1'>

            <label htmlFor='photos' className='ml-2 text-2xl font-bold'>Fotos</label>

            <div className='flex gap-2'>

                <input
                    type="text"
                    placeholder='Digite o link da imagem do lugar do seu anuncio.'
                    className='border border-gray-300 px-4 py-2 rounded-full grow'
                    id='photolink'
                    value={photolink}
                    onChange={(e) => setPhotolink(e.target.value)}
                />
                <button onClick={uploadByLink} className='transition hover:bg-gray-200 cursor-pointer border border-gray-300 px-4 py-2 rounded-full bg-gray-300 font-semibold'>Enviar Foto</button>

            </div>

            <div className='grid grid-cols-5 gap-4 mt-2'>

                {photos.map((photo) => (
                    <img
                    className='w-full aspect-square object-cover rounded-2xl'
                    src={`${axios.defaults.baseURL}/tmp/${photo}`}
                    alt='Imagens do lugar'
                    key={photo}
                    />
                ))}

                <label htmlFor="file" className='text-gray-800 items-center justify-center flex gap-2 aspect-square border border-gray-300 rounded-2xl'>
                    <input type="file" id="file" className='hidden' />
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 8.25H7.5a2.25 2.25 0 0 0-2.25 2.25v9a2.25 2.25 0 0 0 2.25 2.25h9a2.25 2.25 0 0 0 2.25-2.25v-9a2.25 2.25 0 0 0-2.25-2.25H15m0-3-3-3m0 0-3 3m3-3V15" />
                    </svg>

                    Upload
                </label>

            </div>

        </div>
    )
}

export default PhotoUploader;
