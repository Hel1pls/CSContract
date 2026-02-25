import { FC } from 'react'
import { Skin } from '@/shared/types/contract'
import { SkinCard } from '@/shared/ui/SkinCard'
import styles from './ContractSlot.module.scss'

interface ContractSlotProps {
	index: number
	skin: Skin | null
	onAdd: () => void
	onRemove: () => void
}

export const ContractSlot: FC<ContractSlotProps> = ({
	index,
	skin,
	onAdd,
	onRemove,
}) => {
	if (skin) {
		return (
			<div className={styles.filledSlot}>
				<button className={styles.removeBtn} onClick={onRemove} title='Убрать'>
					✕
				</button>
				<SkinCard skin={skin} compact />
			</div>
		)
	}

	return (
		<div className={styles.emptySlot} onClick={onAdd}>
			<span className={styles.slotNumber}>#{index + 1}</span>
			<span className={styles.addIcon}>+</span>
			<span className={styles.label}>Добавить скин</span>
		</div>
	)
}
