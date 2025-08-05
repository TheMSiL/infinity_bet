import { useEffect } from 'react';
import 'swiper/css';
import 'swiper/css/autoplay';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Autoplay, Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import slider_imgTwo from '../../assets/main_slider/slider_item-2.jpg';
import slider_img from '../../assets/main_slider/slider_item.png';
import snow_BL from '../../assets/main_slider/snow_b-l.png';
import snow_BR from '../../assets/main_slider/snow_b-r.png';
import snow_TL from '../../assets/main_slider/snow_t-l.png';
import snow_TR from '../../assets/main_slider/snow_t-r.png';

const slider_items = [
	{
		img: slider_img,
		id: 1,
	},
	{
		img: slider_imgTwo,
		id: 2,
	},
];

const MainSlider = () => {
	useEffect(() => {
		// Убедитесь, что Swiper видит кнопки
		const swiper = document.querySelector('.swiper').swiper;
		swiper.navigation.init();
		swiper.navigation.update();
	}, []);
	return (
		<div
			id='target-component'
			className='main_slider'
			style={{ width: '100%' }}
		>
			<Swiper
				modules={[Autoplay, Navigation]}
				spaceBetween={8}
				slidesPerView={1}
				navigation={{
					nextEl: '.custom-next',
					prevEl: '.custom-prev',
				}}
				autoplay={{ delay: 5000, disableOnInteraction: false }}
				loop={true}
			>
				{slider_items.map(item => (
					<SwiperSlide className='relative rounded-[16px]' key={item.id}>
						<img
							className='absolute xl:max-w-full max-w-[40%] md:max-w-[30%] top-[-15px] left-0'
							src={snow_TL}
						/>
						<img
							className='absolute xl:max-w-full max-w-[25%] md:max-w-[20%] top-[-15px] right-[-5px] md:right-[35px]'
							src={snow_TR}
						/>
						<img
							className='absolute xl:max-w-full max-w-[25%] md:max-w-[20%] bottom-[-20px] left-0'
							src={snow_BL}
						/>
						<img
							className='absolute xl:max-w-full max-w-[40%] md:max-w-[30%] bottom-[-20px] right-0'
							src={snow_BR}
						/>
						<img
							className='rounded-[16px] w-full h-[200px] xl:h-[250px] object-cover'
							src={item.img}
						/>
						<div className='custom-next cursor-pointer w-fit absolute top-[90px] md:top-[100px] xl:top-[120px] right-[20px] z-[60]'>
							<svg
								xmlns='http://www.w3.org/2000/svg'
								width='32'
								height='32'
								viewBox='0 0 32 32'
								fill='none'
							>
								<rect
									width='32'
									height='32'
									rx='12'
									transform='matrix(-1 0 0 1 32 0)'
									fill='#FF614C'
								/>
								<path
									d='M12 15.25C11.5858 15.25 11.25 15.5858 11.25 16C11.25 16.4142 11.5858 16.75 12 16.75L12 15.25ZM20.5303 16.5303C20.8232 16.2374 20.8232 15.7626 20.5303 15.4697L15.7574 10.6967C15.4645 10.4038 14.9896 10.4038 14.6967 10.6967C14.4038 10.9896 14.4038 11.4645 14.6967 11.7574L18.9393 16L14.6967 20.2426C14.4038 20.5355 14.4038 21.0104 14.6967 21.3033C14.9896 21.5962 15.4645 21.5962 15.7574 21.3033L20.5303 16.5303ZM12 16.75L20 16.75L20 15.25L12 15.25L12 16.75Z'
									fill='white'
								/>
							</svg>
						</div>
						<div className='custom-prev cursor-pointer w-fit absolute top-[90px] md:top-[100px] xl:top-[120px] left-[20px] z-[60]'>
							<svg
								xmlns='http://www.w3.org/2000/svg'
								width='32'
								height='32'
								viewBox='0 0 32 32'
								fill='none'
							>
								<rect width='32' height='32' rx='12' fill='#FF614C' />
								<path
									d='M20 15.25C20.4142 15.25 20.75 15.5858 20.75 16C20.75 16.4142 20.4142 16.75 20 16.75L20 15.25ZM11.4697 16.5303C11.1768 16.2374 11.1768 15.7626 11.4697 15.4697L16.2426 10.6967C16.5355 10.4038 17.0104 10.4038 17.3033 10.6967C17.5962 10.9896 17.5962 11.4645 17.3033 11.7574L13.0607 16L17.3033 20.2426C17.5962 20.5355 17.5962 21.0104 17.3033 21.3033C17.0104 21.5962 16.5355 21.5962 16.2426 21.3033L11.4697 16.5303ZM20 16.75L12 16.75L12 15.25L20 15.25L20 16.75Z'
									fill='white'
								/>
							</svg>
						</div>
					</SwiperSlide>
				))}
			</Swiper>
		</div>
	);
};

export default MainSlider;
