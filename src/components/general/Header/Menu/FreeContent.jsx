import free_img from '../../../../assets/free_img.png';

const free_items = [1, 2, 3, 4];

const FreeContent = () => {
	return (
		<div className='overflow-auto grid gap-5 free_height'>
			{free_items.map(item => {
				return (
					<div key={item} className='bg-[#2A313B] rounded-xl'>
						<img className='block w-full' src={free_img} />
						<div className='p-5'>
							<h5 className='text-2xl font-bold mb-6'>100 Фриспинов</h5>
							<div className='text-[#94A0B1] font-medium mb-5'>
								<p>Дата окончания</p>
								<p className='text-white'>21.11.2024, 21:12</p>
							</div>
							<button className='rounded-xl  h-10 bg-[#25CF30] hover:scale-95 green_shadow w-full font-bold flex items-center justify-center'>
								Начать играть
							</button>
						</div>
					</div>
				);
			})}
		</div>
	);
};

export default FreeContent;
