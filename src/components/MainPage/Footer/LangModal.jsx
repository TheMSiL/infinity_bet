import axios from 'axios';

const translatePage = async targetLang => {
	const elementsToTranslate = document.body.querySelectorAll(
		'*:not(script):not(style)'
	);

	const textToTranslate = []; // Массив для всех текстов, которые нужно перевести
	const nodesMap = []; // Сопоставляем текстовые узлы с их индексами для дальнейшего обновления

	// Собираем все тексты для перевода
	for (const element of elementsToTranslate) {
		if (element.childNodes.length > 0) {
			for (const node of element.childNodes) {
				if (node.nodeType === 3 && node.nodeValue.trim()) {
					textToTranslate.push(node.nodeValue.trim());
					nodesMap.push(node); // Сохраняем ссылку на текстовый узел
				}
			}
		}
	}

	// Отправляем один запрос с массивом текстов
	if (textToTranslate.length > 0) {
		try {
			const response = await axios.post(
				'http://test115671.atwebpages.com/translate.php',
				JSON.stringify({
					texts: textToTranslate,
					target_lang: targetLang,
				}),
				{
					headers: {
						'Content-Type': 'application/json',
					},
				}
			);

			// Проверяем ответ и обновляем текстовые узлы
			if (
				response.data &&
				response.data.translations &&
				response.data.translations.length
			) {
				// Обновляем каждый текстовый узел с переведенным текстом
				response.data.translations.forEach((translation, index) => {
					if (nodesMap[index]) {
						nodesMap[index].nodeValue = translation.text;
					}
				});
			} else {
				console.error('Ответ от сервера не содержит переводов:', response.data);
			}
		} catch (error) {
			console.error('Ошибка при переводе:', error);
		}
	}
};

const LangModal = ({
	showLangModal,
	setShowLangModal,
	setActiveLang,
	languages,
	activeLang,
}) => {
	return (
		<div className='rounded-xl bg-[#2a313b] w-full sm:w-[430px] p-4 relative lang_modal'>
			<div className='flex items-center justify-center'>
				<h2 className='font-semibold text-lg'>Language Selection</h2>
				<svg
					onClick={setShowLangModal}
					className='absolute top-4 right-4 cursor-pointer'
					width='22'
					height='23'
					viewBox='0 0 22 23'
					fill='none'
					xmlns='http://www.w3.org/2000/svg'
				>
					<g id='Arrow - Right 4'>
						<path
							id='Vector'
							d='M5.5 6L16.5 17'
							stroke='#5f6b7a'
							strokeWidth='1.5'
							strokeLinecap='round'
							strokeLinejoin='round'
						></path>
						<path
							id='Vector_2'
							d='M16.5 6L5.5 17'
							stroke='#5f6b7a'
							strokeWidth='1.5'
							strokeLinecap='round'
							strokeLinejoin='round'
						></path>
					</g>
				</svg>
			</div>
			<span className='block h-[1px] my-3 w-full bg-[#3b4450]'></span>
			<div className='grid grid-cols-2 gap-y-3 gap-x-3 sm:gap-x-14'>
				{languages.map(lang => {
					const isActive = activeLang && activeLang.title === lang.title;
					return (
						<div
							className={`flex items-center justify-items-center gap-2 rounded-xl p-2 cursor-pointer ${
								isActive
									? 'bg-gray-600 text-white'
									: 'bg-transparent hover:bg-[#3b4450]'
							}`}
							onClick={() => {
								setActiveLang(lang);
								setShowLangModal(!showLangModal);
								translatePage('FR');
							}}
							key={lang.title}
						>
							<img className='w-[30px]' src={lang.img} />
							<p className='font-semibold 480:text-lg'>{lang.title}</p>
						</div>
					);
				})}
			</div>
		</div>
	);
};

export default LangModal;
