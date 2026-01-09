package main

import (
	"net/http"
	"sync"

	"github.com/gin-gonic/gin"
	"github.com/rs/zerolog/log"
	"github.com/spf13/viper"
)

var generationMutex sync.Mutex

func main() {
	initConfig()

	log.Info().Msg("starting backend server")

	r := gin.Default()

	r.POST("/api/generate", generateHandler)
	r.GET("/health", func(c *gin.Context) { c.JSON(http.StatusOK, gin.H{"status": "ok"}) })

	if err := r.Run(); err != nil {
		log.Fatal().Err(err).Msg("server failed")
	}
}

func initConfig() {
	viper.SetConfigName("config")
	viper.SetConfigType("yaml")
	viper.AddConfigPath(".")
	viper.AddConfigPath("..")
	if err := viper.ReadInConfig(); err != nil {
		log.Warn().Err(err).Msg("no config file found; using defaults")
	}
}
