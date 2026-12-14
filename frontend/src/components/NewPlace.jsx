import React, { useState } from 'react'
import { Navigate } from 'react-router-dom'
import axios from 'axios'
import Perks from './Perks';
import { useUserContext } from '../contexts/UserContext.jsx'
import PhotoUploader from './PhotoUploader.jsx';

const NewPlace = () => {

    const { user } = useUserContext()
    const [title, setTitle] = useState("");
    const [city, setCity] = useState("");
    const [perks, setPerks] = useState([]);
    const [photos, setPhotos] = useState([]);
    const [description, setDescription] = useState("");
    const [extras, setExtras] = useState("");
    const [price, setPrice] = useState("");
    const [checkin, setCheckin] = useState("");
    const [checkout, setCheckout] = useState("");
    const [guests, setGuests] = useState("");
    const [redirect, setRedirect] = useState(false);
    const [photolink, setPhotolink] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (
            title &&
            city &&
            //photos.length > 0 &&
            description &&
            price &&
            checkin &&
            checkout &&
            guests
        ) {
            console.log('Todos estão preenchidos.');
        } else {
            alert('Preencha todas as informações antes de enviar!')
        }

        try {
            const newPlace = await axios.post('/places', {
                owner: user._id,
                title ,
                city ,
                photos,
                description ,
                extras ,
                perks,
                price,
                checkin ,
                checkout ,
                guests,
            })
            console.log(newPlace);
            setRedirect(true);
        } catch (error) {

            console.error(error);
            alert('DEU ERRO AO TENTAR CRIAR UM NOVO LUGAR')

        }

    }

    if (redirect) return <Navigate to="/account/places" />

    return (
        <form onSubmit={handleSubmit} className='w-full px-8 flex flex-col gap-6'>

            <div className='flex flex-col gap-1'>

                <label htmlFor='title' className='ml-2 text-2xl font-bold'>Título</label>

                <input
                    type="text"
                    placeholder='Digite o título do seu anúncio.'
                    className='border border-gray-300 px-4 py-2 rounded-full'
                    value={title}
                    id='title'
                    onChange={(e) => setTitle(e.target.value)}
                />

            </div>

            <div className='flex flex-col gap-1'>

                <label htmlFor='city' className='ml-2 text-2xl font-bold'>Cidade e País</label>

                <input
                    type="text"
                    placeholder='Digite a cidade e país do seu anuncio.'
                    className='border border-gray-300 px-4 py-2 rounded-full'
                    value={city}
                    id='city'
                    onChange={(e) => setCity(e.target.value)}
                />

            </div>

            <PhotoUploader {...{ photolink, setPhotolink, setPhotos, photos }} />

            <div className='flex flex-col gap-1'>

                <label htmlFor='description' className='ml-2 text-2xl font-bold'>Descrição</label>

                <textarea
                    placeholder='Digite a descrição do seu anúncio.'
                    className='border border-gray-300 px-4 py-2 rounded-2xl h-36 resize-none'
                    value={description}
                    id='description'
                    onChange={(e) => setDescription(e.target.value)}
                />

            </div>

            <Perks {... { perks, setPerks, setPhotos, photos }} />

            <div className='flex flex-col gap-1'>

                <label htmlFor='extras' className='ml-2 text-2xl font-bold'>Informações Extras</label>

                <textarea
                    placeholder='Digite informações extras do seu anúncio.'
                    className='border border-gray-300 px-4 py-2 rounded-2xl h-36 resize-none'
                    value={extras}
                    id='extras'
                    onChange={(e) => setExtras(e.target.value)}
                />

            </div>

            <div className='flex flex-col gap-1'>

                <h2 className='ml-2 text-2xl font-bold'>Restrições e Preço</h2>

                <div className='grid grid-cols-[repeat(auto-fit,minmax(225px,1fr))] gap-6'>

                    <div className='flex flex-col gap-2'>
                        <label htmlFor='price' className='ml-2 text-xl font-bold'>Preço</label>

                        <input
                            type="number"
                            placeholder='R$500'
                            className='border border-gray-300 px-4 py-2 rounded-full'
                            value={price}
                            id='price'
                            onChange={(e) => setPrice(e.target.value)}
                        />
                    </div>

                    <div className='flex flex-col gap-2'>
                        <label htmlFor='checkin' className='ml-2 text-xl font-bold'>Checkin</label>

                        <input
                            type="text"
                            placeholder='16:00'
                            className='border border-gray-300 px-4 py-2 rounded-full'
                            value={checkin}
                            id='checkin'
                            onChange={(e) => setCheckin(e.target.value)}
                        />
                    </div>

                    <div className='flex flex-col gap-2'>
                        <label htmlFor='checkout' className='ml-2 text-xl font-bold'>Checkout</label>

                        <input
                            type="text"
                            placeholder='12:00'
                            className='border border-gray-300 px-4 py-2 rounded-full'
                            value={checkout}
                            id='checkout'
                            onChange={(e) => setCheckout(e.target.value)}
                        />
                    </div>

                    <div className='flex flex-col gap-2'>
                        <label htmlFor='guests' className='ml-2 text-xl font-bold'>N° Convidados</label>

                        <input
                            type="number"
                            placeholder='6'
                            className='border border-gray-300 px-4 py-2 rounded-full'
                            value={guests}
                            id='guests'
                            onChange={(e) => setGuests(e.target.value)}
                        />

                    </div>

                </div>

            </div>

            <button
                className='hover:bg-primary-500 min-w-44 rounded-full bg-primary-400 text-white px-4 py-2 cursos-pointer transition text-center'>
                Salvar Informações
            </button>

        </form>
    )
}

export default NewPlace;
