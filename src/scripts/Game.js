import Reel from './Reel.js'
import { spinCost, reelStopDelay, winTable } from './constants.js'

export default class Game {

    selctors = {
        balance: '[data-js-game-balance]',
        reels: '[data-js-game-reel]',
        button: '[data-js-game-button]',
        gamecount: '[data-js-game-count]'
    }

    stateClasses = {
        isDisabled: 'is-disabled',
        winline: 'winline',
        visuallyHidden: 'visually-hidden'
    }

    constructor() {
        this.balanceElement = document.querySelector(this.selctors.balance)
        this.buttonElement = document.querySelector(this.selctors.button)
        this.reelElements = document.querySelectorAll(this.selctors.reels)
        this.screenElement = document.querySelector(this.selctors.gamescreen)
        this.countElement = document.querySelector(this.selctors.gamecount)

        this.balance = 1000
        this.isSpinning = false
        this.reels = [...this.reelElements].map(
            el => new Reel(el)
        )

        this.bindEvents()
    }

    updateBalance() {
        this.balanceElement.textContent = this.balance
    }

    setButtonDisabled(isDisabled) {
        this.buttonElement.disabled = isDisabled
        this.buttonElement.classList.toggle(this.stateClasses.isDisabled, isDisabled)
    }

    checkWin(results) {
        const allSame = results.every((symbol) => symbol === results[0])
        if (allSame) {
            return winTable[results[0]] ?? 50
        }
        return 0
    }

    async spin() {
        if (
            this.isSpinning || this.balance < spinCost) {
            if (this.balance < spinCost) alert('Not enogh balance, restart page!')
            return
        }

        this.isSpinning = true
        this.setButtonDisabled(true)

        this.balance -= spinCost
        this.updateBalance()

        const results = await Promise.all(
            this.reels.map((reel, index) =>
                new Promise((resolve) => {
                    setTimeout(() => {
                        reel.spin().then(resolve)
                    }, reelStopDelay[index])
                })
            )
        )

        const winAmount = this.checkWin(results)

        if (winAmount > 0) {

            const div = document.createElement('div')
            div.classList.add(this.stateClasses.winline)
            div.textContent = `You win ${winAmount}$`
            this.countElement.classList.add(this.stateClasses.visuallyHidden)
            this.countElement.after(div)

            setTimeout(() => {
                div.remove()
                this.countElement.classList.remove(this.stateClasses.visuallyHidden)
            }, 2000)

            this.balance += winAmount
            this.updateBalance()
        }

        this.isSpinning = false
        this.setButtonDisabled(false)

    }

    bindEvents() {
        this.buttonElement.addEventListener('click', () => this.spin())
    }
} 
