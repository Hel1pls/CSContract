'use client'

import { FC } from 'react'
import { ContractCalculator } from '@/widgets/contract-calculator'
import styles from './HomePage.module.scss'

export const HomePage: FC = () => {
	return (
		<div className={styles.page}>
			{/* Navigation */}
			<nav className={styles.nav}>
				<div className={styles.logo}>
					<span className={styles.logoIcon}>⚡</span>
					<span className={styles.logoText}>
						CS<span className={styles.logoAccent}>Contract</span>
					</span>
				</div>
				<ul className={styles.navLinks}>
					<li className={`${styles.navLink} ${styles.active}`}>Калькулятор</li>
					<li className={styles.navLink}>Коллекции</li>
					<li className={styles.navLink}>FAQ</li>
				</ul>
			</nav>

			{/* Main Content */}
			<ContractCalculator />

			{/* Footer */}
			<footer className={styles.footer}>
				<p>
					CSContract Calculator — Неофициальный калькулятор контрактов CS:GO /
					CS2
				</p>
				<p style={{ marginTop: 4 }}>
					Данные о скинах предоставлены в демо-режиме. Не является финансовой
					рекомендацией.
				</p>
			</footer>
		</div>
	)
}
