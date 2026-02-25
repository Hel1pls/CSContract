import { FC } from 'react'
import { Skin, SkinRarity } from '@/shared/types/contract'
import styles from './SkinCard.module.scss'

interface SkinCardProps {
	skin: Skin
	compact?: boolean
	price?: number
	onClick?: () => void
}

const rarityClass: Record<SkinRarity, string> = {
	Consumer: styles.consumer,
	Industrial: styles.industrial,
	'Mil-Spec': styles.milSpec,
	Restricted: styles.restricted,
	Classified: styles.classified,
	Covert: styles.covert,
}

export const SkinCard: FC<SkinCardProps> = ({
	skin,
	compact,
	price,
	onClick,
}) => {
	const isKnife = skin.name.startsWith('★')

	return (
		<div
			className={`${styles.skinCard} ${rarityClass[skin.rarity] || ''}`}
			onClick={onClick}
			style={{ '--rarity-color': skin.rarityColor } as React.CSSProperties}
		>
			<div className={styles.imageWrap}>
				{skin.imageUrl ? (
					<img
						src={skin.imageUrl}
						alt={skin.name}
						className={styles.skinImage}
						loading='lazy'
					/>
				) : (
					<div className={styles.placeholder}>{isKnife ? '🔪' : '🔫'}</div>
				)}
			</div>
			<span className={styles.weaponName}>{skin.weaponName}</span>
			<span className={styles.skinName}>{skin.skinName}</span>
			{price !== undefined && price > 0 && (
				<span className={styles.price}>${price.toFixed(2)}</span>
			)}
			{!compact && (
				<>
					<span className={styles.wear}>{skin.wear}</span>
					<div className={styles.meta}>
						<span className={styles.floatVal}>
							{skin.floatValue.toFixed(4)}
						</span>
					</div>
				</>
			)}
		</div>
	)
}
