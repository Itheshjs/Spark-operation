name := "ProductSalesAnalyzer"

version := "1.0"

scalaVersion := "2.13.8"

libraryDependencies ++= Seq(
  "org.apache.spark" %% "spark-core" % "3.3.0",
  "org.apache.spark" %% "spark-sql" % "3.3.0",
  "com.sparkjava" % "spark-core" % "2.9.4"
)

scalacOptions ++= Seq("-deprecation", "-feature")

javacOptions ++= Seq("-source", "11", "-target", "11")