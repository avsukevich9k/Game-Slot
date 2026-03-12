import { Symbols, imagesPath, spinDuration } from './constants.js'

export default class Reel {
    selectors = {
        strip: '[data-js-game-reel-strip]',
    }

    stateClasses = {
        symbol: 'symbol',
        isSpinning: 'is-spinning'
    }

    constructor(reelElement) {
        this.reelElement = reelElement
        this.stripElement = reelElement.querySelector(this.selectors.strip)
        this.currentSymbol = null
        this.init()
    }

    getRandomSymbol() {
        const randomIndex = Math.floor(Math.random() * Symbols.length)
        return Symbols[randomIndex]
    }

    createSymbolElement(symbol) {
        const div = document.createElement('div')
        div.classList.add(this.stateClasses.symbol)
        div.style.background = `
             url("${imagesPath}${symbol}") no-repeat center / contain
            `
        return div
    }

    init() {
        this.currentSymbol = this.getRandomSymbol()
        this.stripElement.innerHTML = ''
        this.stripElement.append(this.createSymbolElement(this.currentSymbol))
    }

    spin() {
        return new Promise((resolve) => {

            this.reelElement.classList.add(this.stateClasses.isSpinning)

            setTimeout(() => {
                this.currentSymbol = this.getRandomSymbol()
                this.stripElement.innerHTML = ''
                this.stripElement.append(this.createSymbolElement(this.currentSymbol))
                this.reelElement.classList.remove(this.stateClasses.isSpinning)

                resolve(this.currentSymbol)
            }, spinDuration)
        })
    }
}