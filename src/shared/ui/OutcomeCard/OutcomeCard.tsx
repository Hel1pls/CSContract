import { FC } from 'react'
import { ContractOutcome } from '@/shared/types/contract'
import styles from './OutcomeCard.module.scss'

interface OutcomeCardProps {
	outcome: ContractOutcome
	price?: number
}

export const OutcomeCard: FC<OutcomeCardProps> = ({ outcome, price = 0 }) => {
	const { skin, chance } = outcome
	const rarityColor = skin.rarityColor || '#4b69ff'
	const isKnife = skin.name.startsWith('★')

	return (
		<div className={styles.outcomeCard}>
			<div className={styles.skinIcon} style={{ borderColor: rarityColor }}>
				{skin.imageUrl ? (
					<img
						src={skin.imageUrl}
						alt={skin.name}
						className={styles.skinImg}
						loading='lazy'
					/>
				) : (
					<span className={styles.fallbackIcon}>{isKnife ? '🔪' : '🔫'}</span>
				)}
			</div>
			<div className={styles.skinInfo}>
				<div className={styles.nameLine}>
					<span className={styles.weaponName}>{skin.weaponName}</span>
					<span className={styles.skinName} style={{ color: rarityColor }}>
						{skin.skinName}
					</span>
				</div>
				{skin.collections.length > 0 && (
					<div className={styles.collection}>{skin.collections[0].name}</div>
				)}
			</div>
			<div className={styles.chanceCol}>
				<span className={styles.chanceValue} style={{ color: rarityColor }}>
					{chance.toFixed(1)}%
				</span>
				<div className={styles.chanceBar}>
					<div
						className={styles.chanceBarFill}
						style={{
							width: `${Math.min(chance, 100)}%`,
							background: rarityColor,
						}}
					/>
				</div>
			</div>
			<div className={styles.priceCol}>
				{price > 0 ? (
					<span className={styles.priceValue}>${price.toFixed(2)}</span>
				) : (
					<span className={styles.priceNA}>—</span>
				)}
			</div>
		</div>
	)
}
